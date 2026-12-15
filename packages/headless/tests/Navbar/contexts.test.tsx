import { render } from "@testing-library/react";

import { NavbarRoot } from "@/Navbar/Root";
import { NavbarList } from "@/Navbar/List";
import { NavbarLink } from "@/Navbar/Link";
import { useNavbar } from "@/Navbar/contexts";

describe("Navbar - contexts", () => {
  it("calls useNavbar inside the Root", () => {
    const TestComponent = () => {
      const context = useNavbar();
      return <div>{context ? "has context" : "no context"}</div>;
    };

    const { getByText } = render(
      <NavbarRoot aria-label="Navbar">
        <TestComponent />
      </NavbarRoot>,
    );

    expect(getByText("has context")).toBeTruthy();
  });

  it("should raise as error if Navbar components are used outside of the Root", () => {
    const errMsg =
      "[WonDesign Headless] useNavbar() must be used inside a NavbarRoot.";

    expect(() => render(<NavbarList>List</NavbarList>)).toThrow(errMsg);

    expect(() => render(<NavbarLink>Link</NavbarLink>)).toThrow(errMsg);
  });
});
