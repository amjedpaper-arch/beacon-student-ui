import { useEffect, useRef, useState } from "react";
import { A4_HEIGHT, A4_WIDTH, CvPage } from "./CvPage";
import type { CvData } from "@/lib/cv";

/** Shows the real-size A4 page scaled down to the space available. */
export function CvPreview({ data, templateId, showPhoto, id, maxScale = 1 }: { data: CvData; templateId: string; showPhoto: boolean; id?: string; maxScale?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [height, setHeight] = useState(A4_HEIGHT);
  const pageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setScale(Math.min(maxScale, el.clientWidth / A4_WIDTH));
      if (pageRef.current) setHeight(pageRef.current.offsetHeight);
    });
    ro.observe(el);
    if (pageRef.current) ro.observe(pageRef.current);
    return () => ro.disconnect();
  }, [maxScale]);
  return (
    <div ref={ref} id={id} className="w-full">
      <div className="cv-scale mx-auto overflow-hidden" style={{ width: A4_WIDTH * scale, height: height * scale }}>
        <div ref={pageRef} className="cv-inner" style={{ width: A4_WIDTH, transform: `scale(${scale})`, transformOrigin: "top left" }} dir="ltr">
          <CvPage data={data} templateId={templateId} showPhoto={showPhoto} />
        </div>
      </div>
    </div>
  );
}
