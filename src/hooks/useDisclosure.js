import { useCallback, useEffect, useMemo, useState } from 'react';

export function useDisclosure(options = {}) {
  const {
    isOpen: controlledIsOpen,
    defaultIsOpen = false,
    onChange,
  } = options;

  const [uncontrolledIsOpen, setUncontrolledIsOpen] = useState(defaultIsOpen);
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : uncontrolledIsOpen;

  const onOpenChange = useCallback((next) => {
    if (!isControlled) setUncontrolledIsOpen(next);
    onChange?.(next);
  }, [isControlled, onChange]);

  const onOpen = useCallback(() => onOpenChange(true), [onOpenChange]);
  const onClose = useCallback(() => onOpenChange(false), [onOpenChange]);
  const onToggle = useCallback(() => onOpenChange(!isOpen), [isOpen, onOpenChange]);

  useEffect(() => {
    if (isControlled) onChange?.(controlledIsOpen);
  }, [isControlled, controlledIsOpen, onChange]);

  return useMemo(() => ({ isOpen, onOpen, onClose, onToggle, onOpenChange }), [isOpen, onOpen, onClose, onToggle, onOpenChange]);
}
