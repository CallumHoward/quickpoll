const key = (pollId: string) => `quickpoll:voted:${pollId}`;

export function getVotedOption(pollId: string): string | null {
  return localStorage.getItem(key(pollId));
}

export function markVoted(pollId: string, optionId: string): void {
  localStorage.setItem(key(pollId), optionId);
}
