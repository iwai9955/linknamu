export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 키. 배포 후에는 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
};

// TODO: 아래 links는 더미 값입니다. 실제 내용으로 바꿔 주세요.
export const profile = {
  name: "김개발",
  bio: "풀스택 개발자: 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  { id: "github", title: "Github", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];
