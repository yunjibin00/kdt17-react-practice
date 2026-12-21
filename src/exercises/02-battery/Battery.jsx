import { useState, useRef } from "react";
import "./Battery.css";

function Battery() {
  // State 및 Ref 선언
  const count = useRef(0);
  const [level, setLevel] = useState(40);
  const [record, setRecord] = useState(null);
  let message = "배터리 충전이 필요합니다.";
  if (level === 0) {
    message = "배터리가 방전되었습니다.";
  } else if (level <= 20) {
    message = "배터리가 부족합니다.";
  } else if (level <= 50) {
    message = "배터리 충전이 필요합니다.";
  } else if (level <= 90) {
    message = "배터리 사용 가능";
  } else if (level === 100) {
    message = "충전이 완료되었습니다!";
  }
  const color = level <= 20 ? "red" : level <= 50 ? "yellow" : "green";
  // 이벤트 핸들러 작성
  function change(amount) {
    const next = level + amount;
    if (next < 0 || next > 100) return;

    if (amount > 0) {
      count.current += 1;
    }

    setLevel(next);
    setRecord(null);
  }

  function showRecord() {
    setRecord(count.current);
  }

  function reset() {
    count.current = 0;
    setLevel(40);
    setRecord(null);
  }

  return (
    <main className="battery-app">
      <div className="battery-card">
        <header className="battery-header">
          <h1>Battery Simulator</h1>
          <span className="battery-version">V.01</span>
        </header>
        <section className="battery-display">
          <p className="battery-label">BATTERY LEVEL</p>
          <p className="battery-percent">
            <strong>{level}</strong>
            <span>%</span>
          </p>
          <div className="battery-gauge">
            <div className="battery-body">
              <div className={`battery-cells ${color}`}>
                {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((value) => (
                  <span
                    key={value}
                    className={level >= value ? "cell active" : "cell"}
                  ></span>
                ))}
              </div>
            </div>
            <div className="battery-terminal"></div>
          </div>
          <div className="battery-scale">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          <p className={`battery-message ${color}`} aria-live="polite">
            {message}
          </p>
        </section>
        <div className="battery-actions">
          <button type="button" className="btn-use" onClick={() => change(-10)}>
            <svg
              className="bi bi-dash"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" />
            </svg>
            사용하기
          </button>
          <button
            type="button"
            className="btn-charge"
            onClick={() => change(10)}
          >
            <svg
              className="bi bi-plus"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
            </svg>
            충전하기
          </button>
        </div>
        <div className="battery-footer">
          <button type="button" className="btn-history" onClick={showRecord}>
            충전 기록 확인
          </button>
          <button type="button" className="btn-reset" onClick={reset}>
            <svg
              className="bi bi-arrow-clockwise"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
              />
              <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
            </svg>
            초기화
          </button>
        </div>
        {record !== null && (
          <section className="record">
            <strong>누적 충전 {record}회</strong>
          </section>
        )}

        {/* 추가 미션 3. 아래 버튼의 주석을 풀고 전원이 켜지면 aria-pressed를 true로 바꿔 주세요. */}
        {/*
        <button type="button" className="power" aria-pressed="false">
          전원 켜기
        </button>
        */}

        {/* 추가 미션 1, 2. 충전 기록 확인을 눌렀을 때만 아래 영역을 보여 주세요. */}
        {/* 미션 1은 p, 미션 2는 ol을 사용합니다. 예시 값은 실제 기록으로 바꿔 주세요. */}
        {/*
        <section className="record">
          <strong>누적 충전 1회</strong>
          <p>마지막 충전 직전 40%</p>
          <ol>
            <li>충전 40%에서 50%로 변경</li>
            <li>사용 50%에서 40%로 변경</li>
          </ol>
        </section>
        */}
      </div>
    </main>
  );
}

export default Battery;
