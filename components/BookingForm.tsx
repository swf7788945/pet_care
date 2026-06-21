"use client";

import { FormEvent, useState } from "react";
import styles from "@/app/Home.module.css";

type Status = { type: "idle" | "loading" | "success" | "error"; message?: string };

export function BookingForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.type === "loading") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus({ type: "loading" });

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) throw new Error(result.error || "提交失败，请稍后再试");

      form.reset();
      setStatus({ type: "success", message: "预约信息已收到，我们会尽快联系你 🐾" });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "提交失败，请稍后再试",
      });
    }
  }

  return (
    <form className={styles.bookingForm} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="name">你的称呼</label>
        <input id="name" name="name" type="text" placeholder="怎么称呼你？" maxLength={50} required />
      </div>
      <div className={styles.field}>
        <label htmlFor="phone">联系电话</label>
        <input id="phone" name="phone" type="tel" placeholder="请输入手机号" minLength={7} maxLength={30} pattern="[0-9+\-\s()]{7,}" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="petType">宠物类型</label>
        <select id="petType" name="petType" defaultValue="CAT">
          <option value="CAT">猫咪</option>
          <option value="SMALL_DOG">小型犬</option>
          <option value="LARGE_DOG">中大型犬</option>
          <option value="OTHER">其他</option>
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="service">想要的服务</label>
        <select id="service" name="service" defaultValue="BASIC_GROOMING">
          <option value="BASIC_GROOMING">基础洗护</option>
          <option value="STYLING">造型美容</option>
          <option value="COAT_CARE">皮毛护理</option>
          <option value="CONSULTATION">到店咨询</option>
        </select>
      </div>
      <div className={`${styles.field} ${styles.full}`}>
        <label htmlFor="note">备注</label>
        <textarea id="note" name="note" maxLength={500} placeholder="可以告诉我们毛孩的名字、品种和特别需要注意的事情" />
      </div>
      <button className={`${styles.btn} ${styles.btnPrimary} ${styles.submitBtn}`} type="submit" disabled={status.type === "loading"}>
        {status.type === "loading" ? "正在提交…" : "提交预约 →"}
      </button>
      <p
        className={`${styles.formStatus} ${status.type === "error" ? styles.formError : ""}`}
        role="status"
        aria-live="polite"
      >
        {status.message}
      </p>
    </form>
  );
}
