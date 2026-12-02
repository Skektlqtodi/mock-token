// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// [예제] 개발 환경 동작 확인용. BondToken 등 실제 컨트랙트 작성 후 삭제할 것.
contract Hello {
    string private greeting;

    constructor(string memory initialGreeting) {
        greeting = initialGreeting;
    }

    function getGreeting() external view returns (string memory) {
        return greeting;
    }

    function setGreeting(string calldata newGreeting) external {
        require(bytes(newGreeting).length > 0, "Hello: empty greeting");
        greeting = newGreeting;
    }
}
