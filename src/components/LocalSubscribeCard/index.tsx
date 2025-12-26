import React from 'react';

const SubscribeCard = ({ 
  mailchimpURL, 
  outerCardStyle: OuterCard, 
  subContainerStyle: SubContainer, 
  subInputStyle: SubInput, 
  subButtonStyle: SubButton 
}) => {
  // Fallback to div if components are not provided
  const Card = OuterCard || 'div';
  const Container = SubContainer || 'div';
  const Input = SubInput || 'div';
  const Button = SubButton || 'div';

  return (
    <Card>
      <Container>
        {/* Using 'as' prop from styled-components if applicable, or just rendering the styled component which might be a div */}
        {/* Assuming the intention was to style the input and button */}
        <Input as="input" type="email" placeholder="Your email" style={{ padding: '10px', width: '70%' }} />
        <Button as="button" style={{ padding: '10px', cursor: 'pointer' }}>Subscribe</Button>
      </Container>
    </Card>
  );
};

export default SubscribeCard;
