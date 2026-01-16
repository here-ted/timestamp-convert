import { Action, ActionPanel, List, Icon } from "@raycast/api";
import { useState } from "react";
import { parseInput, DateResult } from "./utils";

export default function Command() {
  const [searchText, setSearchText] = useState("");
  const [results, setResults] = useState<DateResult[]>(parseInput(""));

  const handleSearch = (text: string) => {
    setSearchText(text);
    const parsedResults = parseInput(text);
    setResults(parsedResults);
  };

  return (
    // @ts-expect-error Fix for React 18 types mismatch
    <List
      onSearchTextChange={handleSearch}
      searchBarPlaceholder="Enter date (YYYY-MM-DD...) or timestamp..."
      throttle
    >
      {results.length === 0 ? (
        // @ts-expect-error Fix for React 18 types mismatch
        <List.EmptyView
          icon={Icon.Clock}
          title="Waiting for input"
          description="Enter a date or timestamp to start converting"
        />
      ) : (
        results.map((item, index) => (
          // @ts-expect-error Fix for React 18 types mismatch
          <List.Item
            key={index}
            title={item.title}
            subtitle={item.subtitle}
            actions={
              // @ts-expect-error Fix for React 18 types mismatch
              <ActionPanel>
                {/* @ts-expect-error Fix for React 18 types mismatch */}
                <Action.CopyToClipboard content={item.value} />
              </ActionPanel>
            }
          />
        ))
      )}
    </List>
  );
}
