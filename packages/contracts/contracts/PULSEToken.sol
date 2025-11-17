// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title PULSEToken
 * @dev Utility token for Polypulse Market
 * Used for staking, trading, and platform operations
 */
contract PULSEToken is ERC20, ERC20Burnable, Ownable {
    // Maximum supply: 1 billion tokens
    uint256 public constant MAX_SUPPLY = 1_000_000_000 * 10**18;

    // Mapping to track staking contracts
    mapping(address => bool) public stakingContracts;

    event StakingContractAdded(address indexed stakingContract);
    event StakingContractRemoved(address indexed stakingContract);

    constructor(address initialOwner) ERC20("Polypulse", "PULSE") Ownable(initialOwner) {
        // Mint initial supply to owner (adjust as needed)
        _mint(initialOwner, 100_000_000 * 10**18); // 100M initial supply
    }

    /**
     * @dev Mint new tokens (only owner)
     * @param to Address to mint tokens to
     * @param amount Amount of tokens to mint
     */
    function mint(address to, uint256 amount) external onlyOwner {
        require(totalSupply() + amount <= MAX_SUPPLY, "Would exceed max supply");
        _mint(to, amount);
    }

    /**
     * @dev Add authorized staking contract
     * @param stakingContract Address of staking contract
     */
    function addStakingContract(address stakingContract) external onlyOwner {
        require(stakingContract != address(0), "Invalid address");
        stakingContracts[stakingContract] = true;
        emit StakingContractAdded(stakingContract);
    }

    /**
     * @dev Remove authorized staking contract
     * @param stakingContract Address of staking contract
     */
    function removeStakingContract(address stakingContract) external onlyOwner {
        stakingContracts[stakingContract] = false;
        emit StakingContractRemoved(stakingContract);
    }

    /**
     * @dev Check if address is authorized staking contract
     * @param account Address to check
     */
    function isStakingContract(address account) external view returns (bool) {
        return stakingContracts[account];
    }
}
