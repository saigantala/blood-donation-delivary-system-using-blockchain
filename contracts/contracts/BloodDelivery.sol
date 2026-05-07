// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract BloodDelivery {
    struct Delivery {
        uint requestId;
        string bloodGroup;
        string destination;
        string status;
        address deliveryAgent;
    }

    mapping(uint => Delivery) public deliveries;

    event DeliveryCreated(uint requestId, string bloodGroup, string destination, address agent);
    event DeliveryStatusUpdated(uint requestId, string status);

    function createDelivery(
        uint _id,
        string memory _bloodGroup,
        string memory _destination
    ) public {
        deliveries[_id] = Delivery(
            _id,
            _bloodGroup,
            _destination,
            "Pending",
            msg.sender
        );
        emit DeliveryCreated(_id, _bloodGroup, _destination, msg.sender);
    }

    function updateDeliveryStatus(
        uint _id,
        string memory _status
    ) public {
        require(deliveries[_id].requestId != 0, "Delivery does not exist");
        deliveries[_id].status = _status;
        emit DeliveryStatusUpdated(_id, _status);
    }
}
