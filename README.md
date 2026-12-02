# mock-token

허용목록 기반 토큰화 채권과 예금토큰을 DvP(Delivery versus Payment)로 동시 결제하는 과정을 보여 주는 테스트넷 전용 모의 발행 학생 프로젝트입니다.

> ⚠️ **경고: 테스트넷 전용, 금전적 가치 없음.**
> 이 프로젝트의 모든 토큰은 학습·시연용이며 실제 채권·예금·금융상품이 아닙니다. 메인넷에 배포하지 마세요.

## 시작하기

필요 환경(준비물): Node.js 22 이상, npm

```bash
git clone https://github.com/Skektlqtodi/mock-token.git
cd mock-token
npm install
npx hardhat test
```

- `npm run compile` / `npm test` / `npm run node`(로컬 노드 실행)도 쓸 수 있습니다.
- Sepolia에 배포하려면 `.env.example`을 `.env`로 복사해 값을 채우세요. 값이 비어 있으면 sepolia 네트워크 설정이 빠지고, 로컬 테스트는 그대로 돌아갑니다. `.env`는 절대 커밋하지 마세요.

## 시연 시나리오 (8단계 요약)

1. **배포**: BondToken, MockDepositToken, DvP 컨트랙트를 로컬 또는 Sepolia에 배포
2. **허용목록 등록**: 관리자가 발행자·투자자 주소를 BondToken 허용목록에 추가
3. **채권 발행**: 발행자가 채권(액면·이자율·만기 고정)을 발행자 계정에 mint
4. **대금 발행**: 은행 역할이 투자자에게 MockDepositToken을 mint
5. **승인(approve)**: 발행자는 채권을, 투자자는 대금을 DvP 컨트랙트에 approve
6. **DvP 결제 성공**: `settle` 한 번으로 채권 → 투자자, 대금 → 발행자 동시 이동
7. **실패 시연 ①**: 허용목록 밖 주소로 채권 이전 시도 → revert
8. **실패 시연 ②**: 대금이 부족한 상태로 `settle` 시도 → 전체 revert (양쪽 잔액 변동 없음)

## 폴더 구조

```
mock-token/
├── contracts/     # Solidity 컨트랙트 (BondToken, MockDepositToken, DvP)
├── test/          # JavaScript 테스트 (성공/실패 케이스)
├── scripts/       # 배포·시연 스크립트
├── docs/          # 문서
├── .github/workflows/test.yml  # CI: compile + test
├── hardhat.config.js
├── .env.example   # 환경변수 예시 (SEPOLIA_RPC_URL, PRIVATE_KEY)
├── CLAUDE.md      # 프로젝트 규칙
└── README.md
```
