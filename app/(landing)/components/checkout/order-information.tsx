import CardWithHeader from "../ui/card-with-header";

const OrderInformation = () => {
  return (
    <CardWithHeader title="Order Information">
      <div className="p-5">
        <div className="input-group">
          <label htmlFor="full_name">Full Name</label>
          <input
            type="text"
            placeholder="Type youre full name"
            id="full_name"
          />
        </div>
        <div className="input-group">
          <label htmlFor="wa_number">Whatsapp Number</label>
          <input
            type="text"
            placeholder="Type youre Whatsapp number"
            id="wa_number"
          />
        </div>
        <div className="input-group">
          <label htmlFor="full_name">Shipping Address</label>
          <textarea
            placeholder="Type youre shipping adress"
            id="shipping_address"
            rows={7}
          />
        </div>
      </div>
    </CardWithHeader>
    
  );
};

export default OrderInformation;
