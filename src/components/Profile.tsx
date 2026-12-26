import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={240}
        height={240}
        loading="eager"
        className="size-60 rounded-full object-cover"
      />
      <h1 className="mt-7 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-muted">{bio}</p>
    </header>
  );
}
