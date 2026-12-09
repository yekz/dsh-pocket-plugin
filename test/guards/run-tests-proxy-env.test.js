// 回归测试：测试运行器不能把 HTTP(S)_PROXY 透传给子进程。
// 背景：Node 的 http.request 会读这些变量；一旦注入，测试里连本机局域网地址的请求
// 会被代理劫持并挂住，导致 tailcat 限速用例超时。以源码静态断言钉住这条不变量。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const runner = readFileSync(fileURLToPath(new URL('../../tools/run-tests.mjs', import.meta.url)), 'utf8')

test('run-tests 显式剔除代理环境变量，避免本机回环请求被代理劫持', () => {
  for (const name of ['HTTP_PROXY', 'HTTPS_PROXY', 'http_proxy', 'https_proxy', 'ALL_PROXY', 'all_proxy']) {
    assert.match(runner, new RegExp(`\\b${name}\\b`), `run-tests.mjs 必须处理 ${name}`)
  }
  assert.match(runner, /delete\s+\w+\[name\]/, '必须从子进程 env 副本中逐个删除代理变量')
  assert.match(runner, /withoutProxy\(process\.env\)/, '两个平台分支都必须经过 withoutProxy')
})
