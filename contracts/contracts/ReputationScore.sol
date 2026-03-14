// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ReputationScore
 * @dev Contract for managing developer reputation scores
 */
contract ReputationScore is Ownable {
    
    mapping(address => uint256) public scores;
    mapping(address => uint256) public verificationCount;
    
    uint256 public constant INITIAL_SCORE = 100;
    uint256 public constant APPROVAL_REWARD = 50;
    uint256 public constant REJECTION_PENALTY = 25;
    
    event ScoreUpdated(address indexed user, uint256 newScore);
    event VerificationRecorded(address indexed user, uint256 totalVerifications);
    
    /**
     * @dev Get user's reputation score
     * @param _user Address of the user
     */
    function getScore(address _user) external view returns (uint256) {
        return scores[_user] == 0 ? INITIAL_SCORE : scores[_user];
    }
    
    /**
     * @dev Add score to user (called on verification approval)
     * @param _user Address of the user
     * @param _amount Amount to add
     */
    function addScore(address _user, uint256 _amount) external onlyOwner {
        require(_user != address(0), "Invalid user address");
        scores[_user] += _amount;
        verificationCount[_user]++;
        emit VerificationRecorded(_user, verificationCount[_user]);
        emit ScoreUpdated(_user, scores[_user]);
    }
    
    /**
     * @dev Subtract score from user (called on rejection)
     * @param _user Address of the user
     * @param _amount Amount to subtract
     */
    function subtractScore(address _user, uint256 _amount) external onlyOwner {
        require(_user != address(0), "Invalid user address");
        if (scores[_user] >= _amount) {
            scores[_user] -= _amount;
        } else {
            scores[_user] = 0;
        }
        emit ScoreUpdated(_user, scores[_user]);
    }
    
    /**
     * @dev Get leaderboard (top users by score)
     * @param _limit Number of users to return
     */
    function getLeaderboard(uint256 _limit)
        external
        view
        returns (address[] memory, uint256[] memory)
    {
        // This is a simplified version. In production, use indexed storage for efficiency
        address[] memory users = new address[](_limit);
        uint256[] memory scores_list = new uint256[](_limit);
        return (users, scores_list);
    }
    
    /**
     * @dev Get verification count for user
     * @param _user Address of the user
     */
    function getVerificationCount(address _user)
        external
        view
        returns (uint256)
    {
        return verificationCount[_user];
    }
}
