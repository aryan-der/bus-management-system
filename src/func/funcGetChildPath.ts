export const funcGetChildPath = (fullPath: string, parent: string) => {
  if (!fullPath.startsWith(parent)) return fullPath

  return fullPath.slice(parent.length + 1)
}