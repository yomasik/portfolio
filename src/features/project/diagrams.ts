// 캔버스 다이어그램을 내보낸 PNG의 표시 크기(파일은 2배 해상도). 이미지를 바꾸면 함께 갱신
export const diagrams = {
  'p01-cancel-flow': { width: 1392, height: 824 },
  'p01-robots': { width: 1312, height: 584 },
  'p01-seo-build': { width: 1552, height: 764 },
  'p01-seo-module': { width: 1392, height: 704 },
  'p01-webview': { width: 1344, height: 824 },
  'p02-adoption': { width: 1136, height: 584 },
  'p02-data-flow': { width: 1728, height: 584 },
  'p02-folders': { width: 1200, height: 664 },
  'p02-screen-types': { width: 1152, height: 544 },
  'p03-automation': { width: 1312, height: 824 },
  'p03-design-vs-impl': { width: 1040, height: 744 },
  'p03-labels': { width: 1104, height: 504 },
  'p03-permissions': { width: 1376, height: 664 },
  'p04-slow-query': { width: 1344, height: 664 },
  'p04-stats': { width: 1048, height: 504 },
  'px-post-join-flow': { width: 1344, height: 804 },
  'px-post-join-migration': { width: 1528, height: 624 },
} as const

export type DiagramName = keyof typeof diagrams
