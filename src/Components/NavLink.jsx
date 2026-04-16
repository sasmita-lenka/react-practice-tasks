import styled from "styled-components";

const Link = styled.a`
  text-decoration: none;
  color: black;
  font-size: 18px;
  cursor: pointer;

  /* Hover effect */
  &:hover {
    color: red;
  }

  /* Hide on mobile */
  @media (max-width: 600px) {
    display: none;
  }
`;

export default function NavLink() {
  return <Link href="#">Dynamic Link</Link>;
}