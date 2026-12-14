export function openCalendar({ canEdit, available, notify }) {
  let slot = "09:00";
  const choices = () => (canEdit() ? available() : []);
  const read = () => slot;

  function move(next) {
    if (!canEdit()) {
      return "denied";
    }
    if (!available().includes(next)) {
      return "conflict";
    }
    slot = next;
    notify(next);
    return "saved";
  }

  return {
    human: { label: "Move booking", choices, act: move, read },
    agent: { choices, act: move, read },
  };
}
