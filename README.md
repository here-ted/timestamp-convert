# Timestamp Converter

A Raycast extension to convert dates to timestamps and vice versa.

## Features

- **Convert Timestamp to Date**: unique support for 10-digit (seconds) and 13-digit (milliseconds) timestamps.
- **Convert Date to Timestamp**: simply enter a date string to get its timestamp.
- **Current Time**: Default view shows the current timestamp and date.
- **Start/End of Day**: Quickly get the timestamp for the start and end of the queried date.

## Usage

Type the command name (default: `timestamp`) and enter your query.

### Supported Input Formats

You can input dates in the following formats:

- **Timestamp**: `1678892233` (seconds) or `1678892233000` (milliseconds)
- **Standard Date**: `2023-03-15 14:30:00`
- **Date only**: `2023-03-15` or `2023/03/15`
- **Compact Date**: `20230315`
- **Slashed Date**: `2023/03/15 14:30:00`

### Output

The extension displays:
- **Now**: The exact timestamp and date for your input.
- **Start of Day**: The timestamp for 00:00:00 of the given date.
- **End of Day**: The timestamp for 23:59:59 of the given date.

Select an item and press `Enter` to copy the value to your clipboard.
