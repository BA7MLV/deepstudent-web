import { existsSync } from 'node:fs'
import { mkdtemp, rename } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'

// 同步时保留原目录。不能移动（权限不足或跨卷）时停止，不清空旧内容。
export async function moveAside(path) {
  if (!existsSync(path)) return
  const parent = await mkdtemp(join(process.platform === 'win32' ? tmpdir() : '/tmp', 'ds-web-'))
  const destination = join(parent, basename(path))
  await rename(path, destination)
  console.log(`[sync] Previous files: ${destination}`)
}
