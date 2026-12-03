import type { CSSProperties } from "react";

const approach =
  "화면을 만드는 것만큼, 사용자가 그 화면까지 도달하는 경로를 중요하게 봅니다. \n" +
  "검색에서 상세와 이력으로 넘어가는 동선을 설계하고,\n로그인이나 배포 직후처럼 사용자 진입이 막힐 수 있는 구간을 살피고,\n" +
  "테스트와 CI로 바뀐 부분이 기존 동작을 깨지 않는지 확인합니다.";

const words = approach.split(" ");

export default function ApproachSection() {
  return (
    <section className="section" aria-labelledby="approach-title">
      <h2 className="section-label" id="approach-title">일하는 방식</h2>
      {/* 단어마다 진행 위치(--p)를 넘겨 스크롤에 따라 순서대로 채운다. */}
      <p className="approach-text">
        {words.map((word, index) => (
          <span key={index} style={{ "--p": index / words.length } as CSSProperties}>{word}{index < words.length - 1 ? " " : ""}</span>
        ))}
      </p>
    </section>
  );
}
