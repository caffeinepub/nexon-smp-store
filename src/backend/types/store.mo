import Common "common";

module {
  public type Product = {
    id : Common.ProductId;
    name : Text;
    description : Text;
    priceInCents : Nat;
    category : Common.Category;
    imageUrl : Text;
    isActive : Bool;
  };

  public type Order = {
    id : Common.OrderId;
    minecraftUsername : Text;
    items : [OrderItem];
    totalInCents : Nat;
    createdAt : Common.Timestamp;
    stripeSessionId : Text;
    status : OrderStatus;
  };

  public type OrderItem = {
    productId : Common.ProductId;
    productName : Text;
    priceInCents : Nat;
    quantity : Nat;
  };

  public type OrderStatus = {
    #pending;
    #completed;
    #failed;
  };

  public type CategoryInfo = {
    id : Common.Category;
    name : Text;
    description : Text;
  };
};
