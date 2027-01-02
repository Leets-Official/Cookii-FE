interface SignupHeadingProps {
  title: string;
  description: string;
}

export function SignupHeading({ title, description }: SignupHeadingProps) {
  return (
    <div className="break-keep text-black">
      <h1 className="text-[28px] leading-[33px] font-semibold">{title}</h1>
      <p className="mt-2.5 text-base leading-[19px]">{description}</p>
    </div>
  );
}
