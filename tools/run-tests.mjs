#!/usr/bin/env node
// 测试临时目录收口：macOS 上每次测试用独立临时根，跑完删掉。
// 背景：直接用系统 TMPDIR 时，mkdtempSync 创建的目录没人回收，约 156 轮后积到 15 GB。
// 只改环境变量，不动测试参数与退出码；非 macOS 原样透传。
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { WRAPPER_TEMP_PREFIX } from './clean-temp-dirs.mjs'

const args = process.argv.slice(2)

// Node 的 http.request 会读这些变量。测试里大量用例连本机回环/局域网地址，
// 代理变量会把这些请求劫持到代理服务器而挂住（典型症状：限速用例 30s 超时）。
// 测试进程一律不继承代理；这不影响被测代码自身对代理的处理（那由用例自行 stub）。
const PROXY_ENV_KEYS = [
  'HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY',
  'http_proxy', 'https_proxy', 'all_proxy',
]

function withoutProxy(env) {
  const clean = { ...env }
  for (const name of PROXY_ENV_KEYS) delete clean[name]
  return clean
}

function run(env) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit', env })
  if (result.error) {
    console.error(`[run-tests] 启动测试失败：${result.error.message}`)
    return 1
  }
  return result.status ?? 1
}

if (process.platform !== 'darwin') {
  process.exit(run(withoutProxy(process.env)))
}

const tempRoot = mkdtempSync(join(tmpdir(), WRAPPER_TEMP_PREFIX))
const env = { ...withoutProxy(process.env), TMPDIR: tempRoot, TMP: tempRoot, TEMP: tempRoot }
let status = 1
try {
  status = run(env)
} finally {
  try {
    rmSync(tempRoot, { recursive: true, force: true })
  } catch (err) {
    console.error(`[run-tests] 清理临时根失败：${err.message}`)
  }
}
process.exit(status)
