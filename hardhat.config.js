require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config({ quiet: true });

// 개인키·RPC 주소는 .env에서만 읽는다 (CLAUDE.md 규칙: 절대 커밋 금지).
const { SEPOLIA_RPC_URL, PRIVATE_KEY } = process.env;

const networks = {
  // 로컬 Hardhat Network (기본)
  hardhat: {},
};

// 두 값이 모두 있을 때만 sepolia 설정을 추가한다.
// 값이 없으면 건너뛰어서 로컬 컴파일·테스트가 에러 없이 돈다.
// 메인넷 설정은 추가하지 않는다 (테스트넷·로컬 전용).
if (SEPOLIA_RPC_URL && PRIVATE_KEY) {
  networks.sepolia = {
    url: SEPOLIA_RPC_URL,
    accounts: [PRIVATE_KEY.startsWith("0x") ? PRIVATE_KEY : `0x${PRIVATE_KEY}`],
    chainId: 11155111,
  };
}

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  defaultNetwork: "hardhat",
  networks,
  // scripts/는 Hardhat paths 설정 항목이 아니므로
  // `npx hardhat run scripts/<파일>.js`로 실행한다.
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
};
