// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title SkillNFT
 * @dev ERC721 NFT contract for skill verification badges
 */
contract SkillNFT is ERC721, Ownable {
    using Counters for Counters.Counter;
    
    Counters.Counter private _tokenIdCounter;
    
    struct SkillBadge {
        string skillName;
        string level;
        uint256 issuedAt;
        address issuer;
        string metadataURI;
    }
    
    mapping(uint256 => SkillBadge) public badges;
    mapping(address => uint256[]) public userBadges;
    
    event BadgeMinted(
        uint256 indexed tokenId,
        address indexed recipient,
        string skillName,
        string level
    );
    
    constructor() ERC721("ProofSkill Badge", "PSKILL") {}
    
    /**
     * @dev Mint a new skill badge NFT
     * @param _to Recipient address
     * @param _skillName Name of the skill
     * @param _level Skill level (Beginner, Intermediate, Advanced)
     * @param _metadataURI URI to badge metadata
     */
    function mintBadge(
        address _to,
        string memory _skillName,
        string memory _level,
        string memory _metadataURI
    ) external onlyOwner returns (uint256) {
        require(_to != address(0), "Invalid recipient");
        require(bytes(_skillName).length > 0, "Skill name cannot be empty");
        
        uint256 tokenId = _tokenIdCounter.current();
        _tokenIdCounter.increment();
        
        _safeMint(_to, tokenId);
        
        badges[tokenId] = SkillBadge({
            skillName: _skillName,
            level: _level,
            issuedAt: block.timestamp,
            issuer: msg.sender,
            metadataURI: _metadataURI
        });
        
        userBadges[_to].push(tokenId);
        
        emit BadgeMinted(tokenId, _to, _skillName, _level);
        
        return tokenId;
    }
    
    /**
     * @dev Get badge details
     * @param _tokenId Token ID
     */
    function getBadge(uint256 _tokenId)
        external
        view
        returns (SkillBadge memory)
    {
        require(_exists(_tokenId), "Badge does not exist");
        return badges[_tokenId];
    }
    
    /**
     * @dev Get user's badges
     * @param _user Address of the user
     */
    function getUserBadges(address _user)
        external
        view
        returns (uint256[] memory)
    {
        return userBadges[_user];
    }
    
    /**
     * @dev Check if token exists (internal)
     */
    function _exists(uint256 tokenId) internal view returns (bool) {
        return ownerOf(tokenId) != address(0);
    }
    
    /**
     * @dev Get token URI
     */
    function tokenURI(uint256 tokenId)
        public
        view
        override
        returns (string memory)
    {
        require(_exists(tokenId), "Badge does not exist");
        return badges[tokenId].metadataURI;
    }
}
