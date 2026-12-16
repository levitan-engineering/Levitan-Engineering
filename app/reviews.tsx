"use client";

import { useEffect, useRef, useState } from "react";
import reviews from "./reviews.json";
import WhatsAppIcon from "./whatsapp-icon";
import { whatsappLink } from "../lib/business";

// Legacy reviews describe personal service over prior years, not the new business profile.
function GoogleMark() {
  return <svg className="review-google-mark" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.03 46.98 31.87 46.98 24.55Z"/><path fill="#FBBC05" d="M10.53 28.59A14.41 14.41 0 0 1 9.75 24c0-1.59.27-3.13.78-4.59l-7.98-6.19A23.87 23.87 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>;
}


function ReviewCard({ quote, displayQuote, name }: { quote: string; displayQuote?: string; name: string }) {
  return <figure className="customer-review" data-review-reveal>
    <span className="review-stars" role="img" aria-label="5 מתוך 5 כוכבים">★★★★★</span>
    <blockquote>{displayQuote || quote}</blockquote>
    <figcaption><span className="review-avatar" aria-hidden="true">{Array.from(name)[0]}</span><span className="review-customer"><strong dir="auto">{name}</strong><small><GoogleMark />ביקורת Google · שירות אישי בעבר{displayQuote ? " · ציטוט מקוצר" : ""}</small></span></figcaption>
  </figure>;
}

export default function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  function updateEdges() {
    const el = track.current;
    if (!el) return;
    const distance = Math.abs(el.scrollLeft);
    setEdges({ start: distance < 2, end: distance >= el.scrollWidth - el.clientWidth - 2 });
  }

  useEffect(() => {
    updateEdges();
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function move(direction: "next" | "previous") {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".customer-review");
    const step = card ? card.getBoundingClientRect().width + 22 : el.clientWidth;
    el.scrollBy({
      left: direction === "next" ? -step : step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  }

  return <section className="customer-reviews section" id="reviews" aria-labelledby="reviews-title">
    <div className="reviews-heading" data-review-reveal>
      <p className="eyebrow">לקוחות ממליצים</p>
      <h2 id="reviews-title"><span>המקצועיות שלנו.</span> <span>הביטחון שלכם.</span></h2>
      <span className="reviews-gold-rule" aria-hidden="true" />
      <p className="reviews-intro">המלצות מלקוחות שליוויתי באופן אישי לאורך שנות ניסיוני בתחום בדק הבית ואיכות הבנייה.</p>
    </div>
    <div className="reviews-trust" data-review-reveal><span className="review-stars" aria-hidden="true">★★★★★</span><span>מבוסס על {reviews.length} חוות דעת של לקוחות</span></div>
    <div className="reviews-carousel">
      <div className="reviews-carousel-controls" aria-label="ניווט בין המלצות">
        <button type="button" aria-label="ההמלצות הקודמות" aria-controls="customer-reviews-track" disabled={edges.start} onClick={() => move("previous")}>→</button>
        <span>גללו ימינה ושמאלה לקריאת ההמלצות</span>
        <button type="button" aria-label="ההמלצות הבאות" aria-controls="customer-reviews-track" disabled={edges.end} onClick={() => move("next")}>←</button>
      </div>
      <div ref={track} id="customer-reviews-track" className="reviews-carousel-track" dir="rtl" tabIndex={0} role="region" aria-label="המלצות לקוחות — גלילה אופקית" onScroll={updateEdges} onKeyDown={event => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? "next" : "previous");
        }
      }}>
        {reviews.map(review => <ReviewCard key={review.name} {...review} />)}
      </div>
    </div>
    <p className="reviews-bridge" data-review-reveal>הם כבר בחרו לבדוק בראש שקט. <strong>עכשיו תורכם.</strong></p>
    <div className="reviews-cta" aria-labelledby="reviews-cta-title">
      <p className="eyebrow">הנכס שלכם. השקט שלכם.</p>
      <h3 id="reviews-cta-title">גם אתם רוצים להיכנס לנכס בראש שקט?</h3>
      <p>בדיקת בדק בית מקצועית ויסודית תעזור לכם לזהות ליקויי בנייה, להבין את מצב הנכס ולקבל החלטות מושכלות לפני קבלת המפתח.</p>
      <div className="reviews-cta-actions"><a className="reviews-book" href="#contact">לתיאום בדיקה מקצועית <span aria-hidden="true">←</span></a><a className="reviews-whatsapp" href={whatsappLink("שלום ידידיה, הגעתי לאתר לויתן הנדסה ואשמח לתאם בדיקת בדק בית מקצועית.")} target="_blank" rel="noreferrer"><WhatsAppIcon />דברו איתנו ב־WhatsApp</a></div>
    </div>
  </section>;
}
