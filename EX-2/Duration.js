// Export the class (ES Module)
export class Duration {
  _totalSeconds;

  constructor(seconds = 0) {
    // ensure number and non-negative
    this._totalSeconds = Math.max(0, Number(seconds) || 0);
  }

  static fromMinutesAndSeconds(minutes = 0, seconds = 0) {
    const total = (Number(minutes) || 0) * 60 + (Number(seconds) || 0);
    return new Duration(total);
  }

  plus = (other) => {
    if (!(other instanceof Duration)) {
      throw new Error("Argument must be a Duration");
    }
    return new Duration(this._totalSeconds + other._totalSeconds);
  };

  /**
   * Subtract another duration.
   * Returns a new Duration (immutable).
   */
  minus = (other) => {
    if (!(other instanceof Duration)) {
      throw new Error("Argument must be a Duration");
    }
    return new Duration(this._totalSeconds - other._totalSeconds);
  };

  toString = () => {
    const minutes = Math.floor(this._totalSeconds / 60);
    const seconds = this._totalSeconds % 60;
    return `${minutes}m ${seconds}s`;
  };
}