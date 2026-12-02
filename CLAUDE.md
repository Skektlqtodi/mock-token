# CLAUDE.md — mock-token 프로젝트 규칙

테스트넷 전용 토큰화 채권 **모의 발행** 학생 프로젝트입니다. 금전적 가치가 없으며 학습·시연 목적입니다.

## 기술 스택

- Solidity `0.8.x` (pragma `^0.8.20` 이상 권장)
- Hardhat, 테스트는 **JavaScript**(Mocha + Chai, ethers)
- OpenZeppelin Contracts **v5**

## 컨트랙트 (3개)

### 1. BondToken
- 허용목록(allowlist) 기반 ERC20
- `decimals()` = **0** (1 토큰 = 채권 1좌)
- 액면가, 이자율, 만기는 **고정값**(생성자에서 설정 후 변경 불가, `immutable` 권장)
- 역할: **발행자(ISSUER)** — mint/burn, **관리자(ADMIN)** — 허용목록 관리, pause/unpause
- `Pausable` 적용: 일시정지 중에는 이전 불가
- 이전 시 송신자·수신자 모두 허용목록에 있어야 함
- **mint/burn은 허용목록 검사에서 제외** (`from == address(0)` 또는 `to == address(0)`인 경우 검사 생략)

### 2. MockDepositToken
- 예금토큰(대금 결제용) 모의 ERC20
- `decimals()` = **0**
- **은행 역할(BANK)** 만 발행(mint) 가능

### 3. DvP
- `settle` **한 번의 호출**로 채권(BondToken)과 대금(MockDepositToken)을 동시에 이동
- 둘 중 하나라도 실패하면 **전체 되돌림(revert)** — 원자성 보장
- 사전에 양측이 DvP 컨트랙트에 `approve` 해 두는 방식

## 테스트 규칙

- **모든 기능은 성공 테스트와 실패 테스트를 함께 작성**
- 반드시 포함할 실패 케이스:
  - 허용목록 밖 주소로의 이전 실패
  - 대금 부족 시 DvP 전체 실패 (채권·대금 잔액 모두 변동 없음 확인)
- 권한 없는 계정의 mint/pause/허용목록 변경 실패, 일시정지 중 이전 실패 등도 함께 확인
- 테스트 파일은 `test/` 아래, 컨트랙트별로 분리

## 범위 제한 (학생 수준으로 단순하게)

다음은 **구현하지 않음**:
- 프록시/업그레이드 패턴
- 오라클
- 실제 KYC 연동
- ERC-3643 전체 구현

## 보안 및 배포

- 개인키·RPC 주소는 **`.env`에만** 저장, **절대 커밋 금지** (`.env.example`에는 빈 값만)
- **메인넷 배포 금지** — Sepolia 테스트넷과 로컬(Hardhat Network)만 사용

## 폴더 구조

```
contracts/  Solidity 컨트랙트
test/       JavaScript 테스트
scripts/    배포·시연 스크립트
docs/       문서
```
