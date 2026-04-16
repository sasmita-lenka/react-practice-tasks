import styled from "styled-components";

const Card = styled.div`
  padding: 20px;
  border-radius: 6px;
  margin: 15px 0;
  text-align: center;

  background-color: ${({ type }) => {
    if (type === "success") return "lightgreen";
    if (type === "error") return "lightcoral";
    return "beige"; //  default color
  }};
`;

export default function StatusCard({ type }) {
  return <Card type={type}>Status Box</Card>;
}