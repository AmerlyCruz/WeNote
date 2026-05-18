export function getNodeBySegments(root, segments) {
  return segments.reduce((currentNode, segment) => {
    if (!currentNode?.children) return null;
    return currentNode.children.find((child) => child.id === segment) || null;
  }, root);
}

export function getBreadcrumbs(root, segments) {
  const breadcrumbs = [{ title: root.title, path: root.path }];
  let currentNode = root;
  let currentPath = root.path;

  for (const segment of segments) {
    currentNode = currentNode?.children?.find((child) => child.id === segment);
    if (!currentNode) break;

    currentPath = `${currentPath}/${currentNode.id}`;
    breadcrumbs.push({ title: currentNode.title, path: currentPath });
  }

  return breadcrumbs;
}
