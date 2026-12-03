import CaseStudy, { type CaseStep } from "./CaseStudy";
import buddyScreenshot from "../assets/buddy-screenshot.png";
import lokkiScreenshot from "../assets/lokki-screenshot.webp";

const newTab = <span className="sr-only"> (새 탭)</span>;

const buddySteps: readonly CaseStep[] = [
  { label: "탐색", title: "검색에서 이력까지 한 번에", body: "사업장·직원 검색, 상세 정보, 사업장 이력 화면과 동적 메뉴·라우팅을 구현했습니다." },
  {
    label: "운영 조사", title: "토큰은 갱신됐는데 앱은 계속 새로고침", body: "배포 후 기존 접속 환경에서는 정상 동작했지만 다른 환경에서는 새로고침이 반복됐습니다. 토큰 갱신이 성공한 뒤에도 초기 인증 요청이 다시 실패하는 흐름을 확인하고, 환경 차이와 직전 변경 사항을 이슈에 기록했습니다.",
    visual: (
      <ol className="request-path is-loop" aria-label="운영에서 관찰한 요청 순서">
        <li className="is-error">초기 요청 실패</li>
        <li className="is-key">토큰 갱신 성공</li>
        <li className="is-error">초기 요청 다시 실패</li>
      </ol>
    ),
  },
  {
    label: "별도 개선", title: "PWA와 브라우저의 로그인 진입 경로 정리", body: "앞선 장애와는 별개로, 앱 설치 여부에 따른 진입과 통합 로그인 후 이동을 팀에서 정리했습니다. 저는 PWA와 일반 브라우저의 진입 분기를 보완하고, 통합 로그인 흐름에서 원래 목적지가 유지되도록 수정했습니다. 이 변경은 릴리스에 포함됐습니다.",
    visual: (
      <ol className="request-path" aria-label="통합 로그인 후 이동 흐름">
        <li>서비스에서 진입</li>
        <li>통합 로그인</li>
        <li className="is-key">원래 목적지로 이동</li>
      </ol>
    ),
  },
  { label: "운영", title: "배포 직후에도 화면이 열리게", body: "배포 뒤 이전 버전의 청크를 요청하다 실패하는 로드 오류를 처리했습니다. 알림 목록의 가상 스크롤과 위치 기반 출퇴근 화면의 상태 표현도 작업했습니다." },
  {
    label: "결과", title: "이미지 3개, 109KB에서 16.8KB로", body: "화면에 쓰이는 PNG 3개를 WebP로 바꾸고 합계 용량을 비교했습니다.",
    visual: (
      <figure className="size-compare">
        <div className="size-row"><span>PNG</span><i style={{ width: "100%" }} /><span>109,235 B</span></div>
        <div className="size-row is-after"><span>WebP</span><i style={{ width: "15.34%" }} /><span className="size-count"><span className="size-static">16,758 B</span></span></div>
        <figcaption>합계 용량 84.66% 감소 · 제품 전체 성능 지표가 아닌 파일 용량 사례입니다.</figcaption>
      </figure>
    ),
  },
];

const lokkiSteps: readonly CaseStep[] = [
  { label: "맥락", title: "조회 다음에 할 일까지", body: "조회 결과를 보는 데서 끝나지 않고, 비교·계산·계획으로 바로 넘어갈 수 있게 기능을 묶었습니다." },
  { label: "문제", title: "기능이 늘어도 길을 잃지 않게", body: "기능을 메뉴에 나열하는 대신, 데스크톱과 모바일 모두에서 조회 이후의 이동이 자연스럽도록 화면 구조와 탐색 경로를 정리했습니다." },
  {
    label: "구현", title: "브라우저와 외부 API 사이에 프록시", body: "Lost Ark Open API 요청은 Vercel Functions 프록시를 거치게 했습니다. 계산 로직은 유틸리티로 분리하고 테스트를 붙였습니다.",
    visual: (
      <ol className="request-path" aria-label="요청 경로">
        <li>브라우저</li>
        <li className="is-key">Vercel Functions 프록시</li>
        <li>Lost Ark Open API</li>
      </ol>
    ),
  },
  {
    label: "검증", title: "공개 전에 매번 같은 순서로", body: "GitHub Actions에서 API 프록시 보안 테스트, 프론트엔드 테스트, 프로덕션 빌드를 순서대로 실행합니다. 계산과 사용자 흐름은 Vitest와 React Testing Library로 확인합니다.",
    visual: (
      <ol className="ci-list" aria-label="CI 단계">
        <li>API 프록시 보안 테스트</li>
        <li>프론트엔드 테스트</li>
        <li>프로덕션 빌드</li>
      </ol>
    ),
  },
  {
    label: "관찰", title: "검색 유입을 숫자로 확인", body: "사이트맵과 검색 메타데이터를 적용한 뒤 검색 엔진별 노출과 클릭을 지켜보고 있습니다.",
    visual: (
      <figure className="metric-list">
        <dl>
          <div><dt>Naver Search Advisor · 최근 30일</dt><dd>노출 1,971 · 클릭 49 · CTR 2.49%</dd></div>
          <div><dt>Google Search Console · 최근 28일</dt><dd>노출 55 · 클릭 6 · CTR 10.91% · 평균 순위 13.0</dd></div>
        </dl>
        <figcaption>2026.09.18 내보내기 기준. 집계 기간이 달라 두 수치는 합산하지 않았습니다.</figcaption>
      </figure>
    ),
  },
];

export default function ProjectsSection() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <h2 className="section-label" id="work-title">프로젝트</h2>
      <CaseStudy
        id="work-buddy"
        title="우리 Buddy"
        subtitle="사내 그룹웨어 PWA · 팀 프로젝트"
        meta={["2025.09 — 현재", "프론트엔드 2명", "Vue 3 · TypeScript · Quasar · Pinia · Workbox · Vitest"]}
        summary="임직원이 사업장·직원 정보를 찾고 알림과 출퇴근을 처리하는 사내 PWA입니다. 검색·상세·이력 화면과 인증, 운영 중 생긴 오류와 UI 상태 처리를 작업했습니다."
        shot={
          <figure className="case-shot is-phone">
            <img src={buddyScreenshot} alt="우리 Buddy 모바일 로그인 화면. 아이디·비밀번호 입력과 계정 찾기, 비밀번호 재설정 메뉴" width={1170} height={2532} loading="lazy" />
          </figure>
        }
        steps={buddySteps}
        retro={<>
          <p>
            운영 서비스에서는 완성된 화면보다, 사용자가 그 화면에 도달해 일을 끝내기까지의 전체 경로가 중요했습니다.
            <br />인증·캐시·배포·위치 권한처럼 프론트엔드 바깥에 있는 경계도 결국 사용자가 겪는 화면입니다.
          </p>
          <p>
            별도 작업에서는 로그인 유입 서비스를 구분할 수 있도록 프론트엔드 요청과 ASP.NET Core 로그 저장을 함께 변경했습니다. 식별자는 선택 항목으로 설계해 프론트엔드와 백엔드 중 어느 쪽을 먼저 배포해도 기존 요청을 처리할 수 있게 했습니다.
          </p>
          <p>
            다음에는 로그인·계정 복구·배포 직후 진입을 시나리오별 점검 목록으로 만들고,
            <br />주요 UI 상태의 회귀 테스트를 늘리려 합니다.
          </p>
        </>}
        note="업무상 공개 가능한 범위만 적었습니다. 내부 소스와 상세 구조는 공개하지 않습니다."
      />
      <CaseStudy
        id="work-lokki"
        title="Lokki"
        subtitle="로스트아크 플레이 도구 · 개인 프로젝트"
        meta={["단독 개발", "React 19 · TypeScript · Tailwind CSS · Vercel Functions · Vitest · GitHub Actions"]}
        summary="캐릭터·원정대 조회부터 비교, 스펙 시뮬레이션, 재련, 시세, 지출 계획까지 한곳에서 이어지는 공개 PWA입니다."
        links={<>
          <a href="https://lokki.vercel.app/" target="_blank" rel="noopener noreferrer">서비스 보기 ↗{newTab}</a>
          <a href="https://github.com/ricky0601/React_LostArk" target="_blank" rel="noopener noreferrer">GitHub ↗{newTab}</a>
        </>}
        shot={
          <figure className="case-shot is-browser">
            <img src={lokkiScreenshot} alt="Lokki 대시보드. 주간 골드와 재련 계산, 시세 랭킹, 캐릭터 비교 도구와 게임 일정" width={1169} height={1801} loading="lazy" />
          </figure>
        }
        steps={lokkiSteps}
        retro={<>
          <p>
            계산 도구는 결과만 보여줘서는 부족했습니다. <br />어떤 데이터와 입력 조건을 썼는지, 외부 API가 실패하면 무엇을 보여줄지까지 화면 설계에 포함해야 했습니다.
          </p>
          <p>
            다음에는 계산별 입력 조건과 가정을 화면에서 더 분명히 보여주고, <br />경계값 테스트와 검색 지표 기록을 정리하려 합니다.
          </p>
        </>}
      />
      <article className="case case-mini" id="work-portfolio" aria-labelledby="work-portfolio-title">
        <h3 id="work-portfolio-title">이 사이트</h3>
        <p>React 19, TypeScript, Vite와 CSS로 만들었습니다. 장식을 덜어내고 사례를 읽는 흐름에 집중했습니다.</p>
        <p className="case-links"><a href="https://github.com/ricky0601/portfolio" target="_blank" rel="noopener noreferrer">GitHub ↗{newTab}</a></p>
      </article>
    </section>
  );
}
