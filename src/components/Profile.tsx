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
        width={176}
        height={176}
        loading="eager"
        className="size-40 rounded-full border-4 border-white/80 object-cover shadow-photo sm:size-44"
      />
      <h1 className="mt-8 text-[1.75rem] leading-tight font-bold tracking-tight">{name}</h1>
      <p className="mt-3 text-[0.9375rem] leading-relaxed font-medium text-balance break-keep text-muted">
        {bio}
      </p>
    </header>
  );
}
