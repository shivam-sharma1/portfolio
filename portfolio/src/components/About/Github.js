import React from "react";
import GitHubCalendar from "react-github-calendar";

function Github() {
  return (
    <div className="gh">
      <h3 className="block-title">Open-source activity</h3>
      <div className="gh-frame">
        <GitHubCalendar
          username="shivam-sharma1"
          blockSize={13}
          blockMargin={4}
          color="#2457d6"
          fontSize={14}
        />
      </div>
    </div>
  );
}

export default Github;
