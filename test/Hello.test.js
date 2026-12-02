// [예제] 개발 환경 동작 확인용. 실제 컨트랙트 테스트 작성 후 contracts/Hello.sol과 함께 삭제할 것.
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Hello (예제)", function () {
  async function deployHello() {
    const Hello = await ethers.getContractFactory("Hello");
    return Hello.deploy("hello");
  }

  it("성공: 배포 시 설정한 인사말을 getter로 읽는다", async function () {
    const hello = await deployHello();
    expect(await hello.getGreeting()).to.equal("hello");
  });

  it("실패: 빈 문자열로 변경하면 revert된다", async function () {
    const hello = await deployHello();
    await expect(hello.setGreeting("")).to.be.revertedWith("Hello: empty greeting");
    expect(await hello.getGreeting()).to.equal("hello");
  });
});
