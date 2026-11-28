import { Spinner } from '#/shared/components/ui/primitives/spinner';

export const PendingScreen = () => {
  return (
    <div className="flex flex-1 items-center justify-center">
      <Spinner className="size-icon-xl" />
    </div>
  );
};
