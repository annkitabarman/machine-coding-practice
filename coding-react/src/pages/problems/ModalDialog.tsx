import { useState, useRef, useEffect, type SubmitEvent } from "react";
import { createPortal } from "react-dom";

export default function ModalDialog() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    if (!isOpen) return;

    // Remember the element that had focus before opening.
    const previouslyFocused = document.activeElement as HTMLElement;

    // Prevent background scrolling.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into the modal.
    nameInputRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (e.key !== "Tab") return;

      const focusableElements =
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );

      if (!focusableElements?.length) {
        e.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const visibleElements = Array.from(focusableElements).filter(
        (element) => element.getClientRects().length > 0,
      );

      const firstElement = visibleElements[0];
      const lastElement = visibleElements[visibleElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      // Restore the previous scroll behavior.
      document.body.style.overflow = previousOverflow;

      // Return focus to the element that opened the modal.
      if (previouslyFocused?.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen]);

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsOpen(false);
  }

  const dialogRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold">My Profile</h2>
      <p className="text-md">Name: {name}</p>
      <p className="text-md">Email: {email}</p>

      <button
        onClick={() => setIsOpen(true)}
        className="text-sm bg-blue-200 px-2 py-1 rounded-sm cursor-pointer"
      >
        Edit profile
      </button>

      {isOpen &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="edit-profile-title"
              tabIndex={-1}
              className="w-full max-w-md rounded-xl bg-pink-300 px-4 py-6 shadow-xl"
            >
              <form onSubmit={handleSubmit} className="space-y-2">
                <div className="flex justify-between gap-2">
                  <label
                    htmlFor="profile-name"
                    className="block text-md font-medium mb-1 py-1"
                  >
                    Name
                  </label>

                  <input
                    ref={nameInputRef}
                    id="user-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-90 rounded-lg border border-gray-300 px-3 py-1 outline-none"
                  ></input>
                </div>

                <div className="flex justify-between gap-2 pt-2">
                  <label
                    htmlFor="profile-email"
                    className="block text-mb font-medium mb-1 py-1"
                  >
                    Email
                  </label>

                  <input
                    id="profile-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-90 rounded-lg border border-gray-300 px-3 py-2 outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 text-sm">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg border border-gray-300 px-4 py-1 cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-purple-600 px-4 py-1 text-white cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
