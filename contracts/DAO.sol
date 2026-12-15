// SPDX-License-Identifier: MIT
pragma solidity 0.9.0;

contract DAO {
    mapping(address => uint256) public votes;
    address[] private members;
    mapping(address => bool) private known;
    uint256 public totalVotes;

    modifier onlyMember() {
        require(votes[msg.sender] > 0, "not a member");
        _;
    }

    constructor(address[] memory founders, uint256[] memory amounts) {
        require(founders.length > 0 && founders.length == amounts.length, "bad input");
        for (uint256 i = 0; i < founders.length; i++) {
            require(founders[i] != address(0) && amounts[i] > 0 && !known[founders[i]], "bad founder");
            _addMember(founders[i]);
            votes[founders[i]] = amounts[i];
            totalVotes += amounts[i];
        }
    }

    function getMembers() external view returns (address[] memory) { return members; }

    function _addMember(address a) private {
        known[a] = true;
        members.push(a);
    }
}
