interface HomeCoupleHeadingProps {
  myName: string;
  partnerName?: string;
  /** 연결 전이면 비워 둡니다. */
  daysTogether?: number;
}

export function HomeCoupleHeading({
  myName,
  partnerName = '초대 전',
  daysTogether,
}: HomeCoupleHeadingProps) {
  return (
    <div className="px-6 pt-6 text-right break-keep wrap-anywhere">
      <p className="font-noto text-[13px] leading-[19.5px] font-medium text-[#5a5a5a]">
        {myName} ♥ {partnerName}
      </p>
      <h1 className="mt-[4.5px] text-[28px] leading-[33px] font-semibold text-black">
        {daysTogether === undefined ? '아직 연결 전이에요' : `만난 지 ${daysTogether}일`}
      </h1>
    </div>
  );
}
