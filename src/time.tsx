import { Action, ActionPanel, List, Icon } from "@raycast/api";
import { useState } from "react";
import { parseInput, DateResult } from "./utils";

export default function Command() {
  const [results, setResults] = useState<DateResult[]>(parseInput(""));

  const handleSearch = (text: string) => {
    const parsedResults = parseInput(text);
    setResults(parsedResults);
  };

  return (
    <List
      onSearchTextChange={handleSearch}
      searchBarPlaceholder="Enter date (YYYY-MM-DD...) or timestamp..."
      throttle
    >
      {results.length === 0 ? (
        <List.EmptyView
          icon={Icon.Clock}
          title="Waiting for input"
          description="Enter a date or timestamp to start converting"
        />
      ) : (
        results.map((item, index) => (
          <List.Item
            key={index}
            title={item.title}
            subtitle={item.subtitle}
            actions={
              <ActionPanel>
                <Action.CopyToClipboard content={item.value} />
              </ActionPanel>
            }
          />
        ))
      )}
    </List>
  );
}
