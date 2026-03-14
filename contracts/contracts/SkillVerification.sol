// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title SkillVerification
 * @dev Main contract for managing skill verification requests and approvals
 */
contract SkillVerification is Ownable, ReentrancyGuard {
    
    enum VerificationStatus { Pending, Approved, Rejected }
    
    struct Verification {
        address developer;
        string skillName;
        string projectHash;
        address mentor;
        VerificationStatus status;
        uint256 timestamp;
        string mentorSignature;
    }
    
    mapping(uint256 => Verification) public verifications;
    mapping(address => uint256[]) public developerVerifications;
    mapping(address => uint256[]) public mentorReviews;
    
    uint256 public verificationCounter;
    
    event VerificationRequested(
        uint256 indexed verificationId,
        address indexed developer,
        string skillName,
        string projectHash
    );
    
    event VerificationApproved(
        uint256 indexed verificationId,
        address indexed mentor,
        string skillName
    );
    
    event VerificationRejected(
        uint256 indexed verificationId,
        address indexed mentor
    );
    
    /**
     * @dev Request skill verification
     * @param _skillName Name of the skill to verify
     * @param _projectHash IPFS hash of the project
     */
    function requestVerification(
        string memory _skillName,
        string memory _projectHash
    ) external {
        require(bytes(_skillName).length > 0, "Skill name cannot be empty");
        require(bytes(_projectHash).length > 0, "Project hash cannot be empty");
        
        uint256 verificationId = verificationCounter++;
        
        verifications[verificationId] = Verification({
            developer: msg.sender,
            skillName: _skillName,
            projectHash: _projectHash,
            mentor: address(0),
            status: VerificationStatus.Pending,
            timestamp: block.timestamp,
            mentorSignature: ""
        });
        
        developerVerifications[msg.sender].push(verificationId);
        
        emit VerificationRequested(verificationId, msg.sender, _skillName, _projectHash);
    }
    
    /**
     * @dev Approve skill verification
     * @param _verificationId ID of the verification to approve
     * @param _signature Mentor's signature
     */
    function approveVerification(
        uint256 _verificationId,
        string memory _signature
    ) external nonReentrant {
        require(_verificationId < verificationCounter, "Invalid verification ID");
        
        Verification storage verification = verifications[_verificationId];
        require(verification.status == VerificationStatus.Pending, "Verification not pending");
        
        verification.mentor = msg.sender;
        verification.status = VerificationStatus.Approved;
        verification.mentorSignature = _signature;
        
        mentorReviews[msg.sender].push(_verificationId);
        
        emit VerificationApproved(_verificationId, msg.sender, verification.skillName);
    }
    
    /**
     * @dev Reject skill verification
     * @param _verificationId ID of the verification to reject
     */
    function rejectVerification(uint256 _verificationId) external {
        require(_verificationId < verificationCounter, "Invalid verification ID");
        
        Verification storage verification = verifications[_verificationId];
        require(verification.status == VerificationStatus.Pending, "Verification not pending");
        
        verification.status = VerificationStatus.Rejected;
        verification.mentor = msg.sender;
        
        emit VerificationRejected(_verificationId, msg.sender);
    }
    
    /**
     * @dev Get verification details
     * @param _verificationId ID of the verification
     */
    function getVerification(uint256 _verificationId)
        external
        view
        returns (Verification memory)
    {
        require(_verificationId < verificationCounter, "Invalid verification ID");
        return verifications[_verificationId];
    }
    
    /**
     * @dev Get developer's verifications
     * @param _developer Address of the developer
     */
    function getDeveloperVerifications(address _developer)
        external
        view
        returns (uint256[] memory)
    {
        return developerVerifications[_developer];
    }
    
    /**
     * @dev Get mentor's reviews
     * @param _mentor Address of the mentor
     */
    function getMentorReviews(address _mentor)
        external
        view
        returns (uint256[] memory)
    {
        return mentorReviews[_mentor];
    }
}
