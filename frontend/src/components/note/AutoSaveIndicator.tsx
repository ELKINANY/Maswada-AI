import { CircleAlertIcon, CircleCheckIcon, Loader2Icon } from "lucide-react";
import type { autoSaveStatus } from "../../types/index";
import { FormattedMessage } from "react-intl";

type props = {
  noteStatus: autoSaveStatus;
};

function AutoSaveIndicator({ noteStatus }: props) {
  switch (noteStatus) {
    case "saving...":
      return (
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Loader2Icon className="size-4 animate-spin" />
          <span><FormattedMessage id="saving" /></span>
        </div>
      );
    case "saved":
      return (
        <div className="flex items-center gap-2 text-sm text-green-500">
          <CircleCheckIcon className="size-4" />
          <span><FormattedMessage id="saved" /></span>
        </div>
      );
    case "Unsaved Changes":
      return (
        <div className="flex items-center gap-2 text-sm text-orange-500">
          <CircleAlertIcon className="size-4 " />
          <span><FormattedMessage id="unsavedChanges" /></span>
        </div>
      );
    case "initial":
      default:
      return null
  }
}

export default AutoSaveIndicator