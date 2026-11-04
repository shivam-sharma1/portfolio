import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

function Github() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
      <h2 className="project-heading" style={{ paddingBottom: "20px" }}>
        Days I <strong className="purple">Code</strong> in free time
      </h2>
      <div className="gh-frame">
        <GitHubCalendar
          username="shivam-sharma1"
          blockSize={15}
          blockMargin={5}
          color="#ff6b9d"
          fontSize={16}
        />
      </div>
    </Row>
  );
}

export default Github;
