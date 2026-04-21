// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Attendance {
    struct Record {
        string studentId;
        string subject;
        uint256 timestamp;
        string status;
        bytes32 recordHash;
    }

    mapping(string => Record[]) private attendanceByStudent;
    mapping(bytes32 => bool) private recordExists;

    event AttendanceMarked(
        address indexed setter,
        string indexed studentId,
        string subject,
        uint256 timestamp,
        string status,
        bytes32 recordHash
    );

    function markAttendance(
        string memory studentId,
        string memory subject,
        string memory status,
        bytes32 recordHash
    ) public {
        require(bytes(studentId).length > 0, "Student ID required");
        require(bytes(subject).length > 0, "Subject required");
        require(bytes(status).length > 0, "Status required");
        require(recordHash != bytes32(0), "Record hash required");

        bytes32 entryId = keccak256(abi.encodePacked(studentId, subject, status, recordHash));
        require(!recordExists[entryId], "Duplicate attendance entry");

        attendanceByStudent[studentId].push(Record({
            studentId: studentId,
            subject: subject,
            timestamp: block.timestamp,
            status: status,
            recordHash: recordHash
        }));

        recordExists[entryId] = true;

        emit AttendanceMarked(msg.sender, studentId, subject, block.timestamp, status, recordHash);
    }

    function getAttendanceByStudent(string memory studentId)
        public
        view
        returns (
            string[] memory studentIds,
            string[] memory subjects,
            uint256[] memory timestamps,
            string[] memory statuses,
            bytes32[] memory hashes
        )
    {
        Record[] storage records = attendanceByStudent[studentId];
        uint256 length = records.length;

        studentIds = new string[](length);
        subjects = new string[](length);
        timestamps = new uint256[](length);
        statuses = new string[](length);
        hashes = new bytes32[](length);

        for (uint256 i = 0; i < length; i++) {
            studentIds[i] = records[i].studentId;
            subjects[i] = records[i].subject;
            timestamps[i] = records[i].timestamp;
            statuses[i] = records[i].status;
            hashes[i] = records[i].recordHash;
        }
    }

    function verifyRecord(
        string memory studentId,
        uint256 index,
        bytes32 expectedHash
    ) public view returns (bool) {
        Record[] storage records = attendanceByStudent[studentId];
        if (index >= records.length) {
            return false;
        }
        return records[index].recordHash == expectedHash;
    }
}
