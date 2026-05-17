export default function Loading() {
  return (
    <>
      <style>{`
        .cat-stage {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.75rem;
          min-height: 50vh;
          padding: 2rem;
        }
        .cat {
          color: var(--foreground);
          position: relative;
          width: 130px;
          height: 120px;
          animation: cat-bob 0.32s linear infinite;
        }
        .cat-body,
        .cat-legs {
          position: absolute;
          top: 0;
          left: 0;
          width: 10px;
          height: 10px;
        }
        .cat-body {
          box-shadow:
            80px 0 0, 120px 0 0,
            70px 10px 0, 80px 10px 0, 110px 10px 0, 120px 10px 0,
            70px 20px 0, 80px 20px 0, 90px 20px 0, 100px 20px 0, 110px 20px 0, 120px 20px 0,
            60px 30px 0, 70px 30px 0, 80px 30px 0, 90px 30px 0, 100px 30px 0, 110px 30px 0, 120px 30px 0,
            60px 40px 0, 70px 40px 0, 80px 40px 0, 100px 40px 0, 110px 40px 0, 120px 40px 0,
            10px 50px 0, 60px 50px 0, 70px 50px 0, 80px 50px 0, 90px 50px 0, 100px 50px 0, 110px 50px 0, 120px 50px 0,
            0 60px 0, 10px 60px 0, 40px 60px 0, 50px 60px 0, 60px 60px 0, 70px 60px 0, 80px 60px 0, 90px 60px 0, 100px 60px 0, 110px 60px 0, 120px 60px 0,
            10px 70px 0, 20px 70px 0, 30px 70px 0, 40px 70px 0, 50px 70px 0, 90px 70px 0, 100px 70px 0, 110px 70px 0, 120px 70px 0,
            10px 80px 0, 20px 80px 0, 30px 80px 0, 40px 80px 0, 50px 80px 0, 90px 80px 0, 100px 80px 0, 110px 80px 0, 120px 80px 0,
            20px 90px 0, 30px 90px 0, 40px 90px 0, 50px 90px 0, 60px 90px 0, 70px 90px 0, 80px 90px 0, 90px 90px 0, 100px 90px 0, 110px 90px 0;
        }
        .cat-legs {
          animation: cat-run 0.32s linear infinite;
        }
        @keyframes cat-run {
          0%, 49.99% {
            box-shadow:
              30px 100px 0, 50px 100px 0, 90px 100px 0, 110px 100px 0,
              20px 110px 0, 60px 110px 0, 90px 110px 0, 120px 110px 0;
          }
          50%, 100% {
            box-shadow:
              30px 100px 0, 40px 100px 0, 100px 100px 0, 110px 100px 0,
              30px 110px 0, 40px 110px 0, 100px 110px 0, 110px 110px 0;
          }
        }
        @keyframes cat-bob {
          0%, 49.99% { transform: translateY(-4px); }
          50%, 100% { transform: translateY(0); }
        }
        .cat-loading-text {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 0.875rem;
          letter-spacing: 0.05em;
          opacity: 0.65;
          margin: 0;
        }
        @media (prefers-reduced-motion: reduce) {
          .cat,
          .cat-legs {
            animation: none;
          }
        }
      `}</style>
      <div className="cat-stage" role="status" aria-label="페이지를 불러오는 중">
        <div className="cat">
          <div className="cat-body" />
          <div className="cat-legs" />
        </div>
        <p className="cat-loading-text">본문 불러오는 중…</p>
      </div>
    </>
  );
}
