import { Alerter as Component, type AlerterProps } from "@wondesign/alert";

import { Alert } from "./Alert";
import { Confirm } from "./Confirm";

function Alerter({
  AlertComponent = Alert,
  ConfirmComponent = Confirm,
  ...rest
}: Readonly<AlerterProps>) {
  return (
    <Component
      {...rest}
      AlertComponent={AlertComponent}
      ConfirmComponent={ConfirmComponent}
    />
  );
}

export { Alerter, type AlerterProps };
