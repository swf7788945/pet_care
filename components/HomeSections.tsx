import Image from "next/image";
import groomingArea from "@/assets/images/store-grooming-area.jpg";
import catRoom from "@/assets/images/store-cat-room.jpg";
import reception from "@/assets/images/store-reception.jpg";
import locationMap from "@/assets/mu-paw-location-map.svg";
import { BookingForm } from "./BookingForm";
import { HeroArt } from "./HeroArt";
import styles from "@/app/Home.module.css";

const services = [
  ["🛁", "基础洗护", "清洁、护毛、吹干、梳理、剪指甲、清耳朵与足底护理，一次舒服的大扫除。", "#pricing", "查看价格 →"],
  ["✂️", "造型美容", "根据品种、毛量和日常习惯设计造型，好看之余，也让居家打理更轻松。", "#booking", "预约咨询 →"],
  ["🌿", "皮毛护理", "针对干燥、打结、敏感等问题，提供深层保湿、去浮毛和舒缓 SPA 方案。", "#booking", "了解方案 →"],
] as const;

const storeCards = [
  [groomingArea, "明亮整洁的开放式宠物洗护区，配有独立浴池和可视玻璃", "Open grooming area", "开放式洗护区", "独立浴池与操作台一宠一清洁，透过可视玻璃，护理过程清楚可见。"],
  [catRoom, "柔和安静的猫咪独立护理室，设有吸音墙面和休息格", "Cat-only room", "猫咪安静区", "猫犬分区、柔和照明，减少声音与陌生气味带来的压力。"],
  [reception, "温暖舒适的宠物店接待与等候区，可透过玻璃看到洗护区域", "Waiting lounge", "等候休息区", "家长可以舒服等候，也能随时关注毛孩的洗护状态。"],
] as const;

const prices = [
  ["猫咪洗护", "🐱", "¥128", ["温和清洁与护毛", "吹干、梳毛、去浮毛", "指甲、耳道与足底护理"]],
  ["小型犬洗护", "🐶", "¥98", ["双重清洁与护毛", "吹干、拉毛、基础修整", "指甲、耳道与足底护理"]],
  ["中大型犬", "🦮", "¥168", ["深层清洁与护毛", "分层吹干、去废毛", "指甲、耳道与足底护理"]],
] as const;

const reviews = [
  ["我家团子以前洗澡会一直发抖，这次居然全程很平静。美容师一直轻声安抚，还拍了好多过程视频，真的很放心。", "🐩", "团子妈妈", "比熊 · 2岁"],
  ["猫犬分区这点太加分了！店里没有很重的香味，洗完是淡淡的干净味道。猫咪回家后情绪也很稳定。", "🐈", "奶盖家长", "英短 · 4岁"],
  ["美容师不是一味剪得可爱，而是先问我们的生活习惯。新造型好看又好打理，细节真的能感受到专业。", "🐕", "麦麦爸爸", "雪纳瑞 · 3岁"],
] as const;

export function Hero() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroContent} data-reveal>
            <span className={styles.eyebrow}>Gentle care for every paw</span>
            <h1>洗去小烦恼，<br />蓬松一整天<span>。</span></h1>
            <p className={styles.heroCopy}>不赶时间、不做流水线。用温和的产品、耐心的陪伴，让每只毛孩子都能安心享受洗护。</p>
            <div className={styles.heroActions}>
              <a className={`${styles.btn} ${styles.btnPrimary}`} href="#booking">预约洗护 ↗</a>
              <a className={`${styles.btn} ${styles.btnLight}`} href="#services">看看服务 ↓</a>
            </div>
            <div className={styles.trustRow}><span>✓ 一宠一消毒</span><span>✓ 全程可视</span><span>✓ 猫犬分区</span></div>
          </div>
          <div className={styles.heroVisual} data-reveal>
            <div className={styles.blob} />
            <div className={styles.petArt}><HeroArt /></div>
            <div className={`${styles.floatCard} ${styles.rating}`}><b>★ 4.9 超高好评</b><small>来自 600+ 位毛孩家长</small></div>
            <div className={`${styles.floatCard} ${styles.clean}`}><b>🫧 温和低敏洗护</b><small>根据肤质定制方案</small></div>
          </div>
        </div>
      </section>
      <div className={styles.marquee} aria-hidden="true"><div>温和洗护　✦　专业美容　✦　猫犬分区　✦　独立消毒　✦　全程可视　✦　拒绝笼养</div></div>
    </>
  );
}

export function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.container}>
        <SectionHeading eyebrow="Our services" title={<>从鼻尖到爪爪，<br />每一处都认真照顾</>} copy="每只毛孩都有自己的性格和需求。我们不套用固定流程，而是为它选择真正合适的护理方式。" />
        <div className={styles.cardGrid}>
          {services.map(([icon, title, copy, href, link], index) => (
            <article key={title} className={`${styles.serviceCard} ${index === 1 ? styles.featured : ""}`} data-reveal>
              <div className={styles.serviceIcon}>{icon}</div><h3>{title}</h3><p>{copy}</p><a href={href}>{link}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const features = [["01", "持证美容师", "平均 5 年以上一线经验"], ["02", "天然低敏产品", "成分透明，拒绝刺激香精"], ["03", "一宠一清洁", "工具、浴池、台面独立消毒"], ["04", "全程透明可视", "开放式洗护区，过程更放心"]];
  return (
    <section className={`${styles.section} ${styles.about}`} id="about">
      <div className={`${styles.container} ${styles.aboutGrid}`}>
        <div className={styles.aboutVisual} data-reveal>
          <div className={styles.aboutNote}>“洗澡不可怕，<b>今天也很勇敢！”</b></div>
          <div className={styles.catArt}>🐱<span>🪮</span></div>
        </div>
        <div className={styles.aboutCopy} data-reveal>
          <span className={styles.eyebrow}>Why mu paw</span>
          <h2>温柔不是口号，<br />而是每个小动作</h2>
          <p>我们知道，有些毛孩怕水、怕风，也害怕陌生环境。所以我们放慢速度，用零食、安抚和熟悉的气味建立信任。洗得干净很重要，洗得安心更重要。</p>
          <div className={styles.features}>
            {features.map(([num, title, copy]) => <div className={styles.feature} key={num}><span>{num}</span><div><b>{title}</b><p>{copy}</p></div></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Store() {
  return (
    <section className={`${styles.section} ${styles.store}`} id="store">
      <div className={styles.container}>
        <div className={styles.storeHead}>
          <SectionHeading eyebrow="A look inside" title={<>看得见的干净，<br />待得住的安心</>} copy="从独立分区到开放式洗护，每个空间都围绕毛孩的安全感设计。明亮、通风，也让家长随时看得见。" />
          <div className={styles.storeIntro} data-reveal><b>欢迎到店参观 👋</b>第一次来不用急着洗护，可以先陪毛孩熟悉气味和环境，再慢慢认识美容师。</div>
        </div>
        <div className={styles.storeGallery}>
          {storeCards.map(([image, alt, label, title, copy]) => (
            <figure className={styles.storeCard} key={title} data-reveal>
              <Image src={image} alt={alt} sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw" />
              <figcaption><span>{label}</span><h3>{title}</h3><p>{copy}</p></figcaption>
            </figure>
          ))}
        </div>
        <div className={styles.storePoints} data-reveal><span>🌿 每日通风与空气净化</span><span>🫧 一宠一清洁消毒</span><span>🐱 猫犬独立护理分区</span><span>👀 开放透明全程可视</span></div>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [["01", "到店沟通", "了解性格、健康情况和你的护理期待。"], ["02", "身体检查", "检查皮肤、耳道、毛结，确认合适方案。"], ["03", "温柔洗护", "低敏清洁、护毛吹干，全程耐心安抚。"], ["04", "快乐回家", "反馈护理情况，并附上日常养护建议。"]];
  return (
    <section className={styles.section} id="process"><div className={styles.container}>
      <SectionHeading eyebrow="How it works" title={<>四步，收获一只<br />香香软软的毛孩子</>} />
      <div className={styles.processGrid}>{steps.map(([num, title, copy]) => <div className={styles.step} key={num} data-reveal><span>{num}</span><h3>{title}</h3><p>{copy}</p></div>)}</div>
    </div></section>
  );
}

export function Pricing() {
  return (
    <section className={`${styles.section} ${styles.pricing}`} id="pricing"><div className={styles.container}>
      <div className={styles.priceWrap} data-reveal>
        <div className={styles.priceHead}><div><span className={styles.eyebrow}>Simple pricing</span><h2>价格清楚，<br />安心不绕弯</h2></div><p>以下为基础洗护参考价，实际价格会根据毛量、体型、毛结情况在服务前确认。</p></div>
        <div className={styles.priceGrid}>{prices.map(([title, emoji, price, items], index) => <article className={`${styles.priceCard} ${index === 1 ? styles.popular : ""}`} key={title}><div className={styles.petType}><h3>{title}</h3><span>{emoji}</span></div><div className={styles.price}>{price} <small>/ 起</small></div><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
      </div>
    </div></section>
  );
}

export function Reviews() {
  return (
    <section className={styles.section} id="reviews"><div className={styles.container}>
      <SectionHeading eyebrow="Happy tails" title={<>毛孩子舒服，<br />家长自然会说话</>} />
      <div className={styles.cardGrid}>{reviews.map(([copy, avatar, name, pet]) => <article className={styles.review} key={name} data-reveal><div className={styles.stars}>★★★★★</div><p>{copy}</p><div className={styles.reviewer}><span>{avatar}</span><div><b>{name}</b><small>{pet}</small></div></div></article>)}</div>
    </div></section>
  );
}

export function Booking() {
  return (
    <section className={`${styles.section} ${styles.booking}`} id="booking"><div className={styles.container}>
      <div className={styles.bookingWrap} data-reveal>
        <div className={styles.bookingInfo}><span className={styles.eyebrow}>Book a spa day</span><h2>给毛孩子，<br />约一个舒服的下午</h2><p>提交后我们会尽快与你确认服务项目和到店时间。也可以直接电话或微信联系我们。</p><div className={styles.contactList}><div><span>电话</span>　400-888-0520</div><div><span>营业</span>　周一至周日 10:00–20:00</div><div><span>地址</span>　上海市静安区暖爪路 88 号</div></div></div>
        <BookingForm />
        <figure className={styles.locationMap}>
          <Image src={locationMap} alt="沐爪宠物洗护到店地图：门店位于暖爪路 88 号，靠近静安公园，从地铁 2 号口步行约 5 分钟，附近设有公共停车场" />
          <figcaption><div><b>到店地图 · 上海市静安区暖爪路 88 号</b><span>地铁出口、步行路线与附近停车位置，一张图就能找到。</span></div><em>地铁口步行约 5 分钟</em></figcaption>
        </figure>
      </div>
    </div></section>
  );
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: React.ReactNode; copy?: string }) {
  return <div className={styles.sectionHeading} data-reveal><span className={styles.eyebrow}>{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}
