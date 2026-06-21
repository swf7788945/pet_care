export function HeroArt() {
  return (
    <svg viewBox="0 0 620 610" role="img" aria-label="一只洗完澡后开心的狗狗插画">
      <ellipse cx="309" cy="554" rx="208" ry="31" fill="#b6d8ca" opacity=".7" />
      <path d="M160 364c-20 6-55 45-62 96-4 28 24 55 60 43 25-8 33-52 23-91-6-25-9-40-21-48Z" fill="#db8458" />
      <path d="M460 364c20 6 55 45 62 96 4 28-24 55-60 43-25-8-33-52-23-91 6-25 9-40 21-48Z" fill="#db8458" />
      <path d="M158 377c16-104 74-159 152-159s136 55 152 159c15 98-52 179-152 179S143 475 158 377Z" fill="#f3aa74" />
      <path d="M171 265c-52-11-78-50-63-92 13-36 57-41 93-7 29 27 31 62 10 91-11 15-25 11-40 8Z" fill="#e68d5e" />
      <path d="M449 265c52-11 78-50 63-92-13-36-57-41-93-7-29 27-31 62-10 91 11 15 25 11 40 8Z" fill="#e68d5e" />
      <path d="M140 190c10-20 32-20 51-4 15 13 20 31 17 49-26-6-52-21-68-45Z" fill="#8b563d" opacity=".55" />
      <path d="M480 190c-10-20-32-20-51-4-15 13-20 31-17 49 26-6 52-21 68-45Z" fill="#8b563d" opacity=".55" />
      <ellipse cx="310" cy="404" rx="112" ry="102" fill="#ffd3ad" />
      <ellipse cx="251" cy="346" rx="16" ry="20" fill="#17372f" />
      <ellipse cx="369" cy="346" rx="16" ry="20" fill="#17372f" />
      <circle cx="246" cy="340" r="5" fill="#fff" /><circle cx="364" cy="340" r="5" fill="#fff" />
      <path d="M289 392c0-13 9-23 21-23s21 10 21 23c0 10-9 19-21 19s-21-9-21-19Z" fill="#55392e" />
      <path d="M310 409c-2 28-21 44-46 31M310 409c2 28 21 44 46 31" fill="none" stroke="#55392e" strokeWidth="8" strokeLinecap="round" />
      <path d="M292 438c5 24 34 27 42 1-13-5-28-5-42-1Z" fill="#ef7d80" />
      <path d="M190 305c-27 7-46 30-49 57m289-57c27 7 46 30 49 57" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" opacity=".9" />
      {[["195","269","33"],["221","247","27"],["251","261","34"],["281","241","32"],["317","255","36"],["351","239","31"],["384","259","35"],["414","247","26"],["439","271","32"]].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#fff" opacity=".95" />
      ))}
      <circle cx="96" cy="123" r="22" fill="#fff" opacity=".85" />
      <circle cx="72" cy="83" r="12" fill="#fff" opacity=".75" />
      <circle cx="530" cy="113" r="18" fill="#fff" opacity=".85" />
    </svg>
  );
}
