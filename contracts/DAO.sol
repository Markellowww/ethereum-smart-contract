// SPDX-License-Identifier: MIT
pragma solidity 0.9.0;

contract DAO {
    struct Proposal {
        string title;
        string[] options;
        uint256[] tally;
        uint256 deadline;
        uint256 voted;
    }

    mapping(address => uint256) public votes;
    address[] private members;
    mapping(address => bool) private known;
    uint256 public totalVotes;

    Proposal[] private proposals;
    mapping(uint256 => mapping(address => uint256)) public weight;
    mapping(uint256 => mapping(address => bool)) public hasVoted;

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

    function createProposal(string calldata title, string[] calldata options, uint256 deadline)
        external onlyMember
    {
        require(options.length >= 2, "need 2+ options");
        require(deadline > block.timestamp, "deadline in past");
        uint256 id = proposals.length;
        Proposal storage p = proposals.push();
        p.title = title;
        p.deadline = deadline;
        for (uint256 i = 0; i < options.length; i++) {
            p.options.push(options[i]);
            p.tally.push(0);
        }
        for (uint256 i = 0; i < members.length; i++) {
            weight[id][members[i]] = votes[members[i]];
        }
    }

    function vote(uint256 id, uint256 option) external {
        Proposal storage p = proposals[id];
        require(!isFinished(id), "finished");
        require(option < p.options.length, "bad option");
        require(!hasVoted[id][msg.sender], "already voted");
        uint256 w = weight[id][msg.sender];
        require(w > 0, "no votes");
        hasVoted[id][msg.sender] = true;
        p.tally[option] += w;
        p.voted += w;
    }

    function isFinished(uint256 id) public view returns (bool) {
        Proposal storage p = proposals[id];
        return block.timestamp >= p.deadline || p.voted == totalVotes;
    }

    function getProposal(uint256 id) external view returns (
        string memory title, string[] memory options, uint256[] memory tally,
        uint256 deadline, bool finished
    ) {
        Proposal storage p = proposals[id];
        return (p.title, p.options, p.tally, p.deadline, isFinished(id));
    }

    function proposalCount() external view returns (uint256) { return proposals.length; }
    
    function getMembers() external view returns (address[] memory) { return members; }

    function _addMember(address a) private {
        known[a] = true;
        members.push(a);
    }
}
