import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import Types "../types/store";
import StoreLib "../lib/store";

mixin (
  accessControlState : AccessControl.AccessControlState,
  products : Map.Map<Common.ProductId, Types.Product>,
  orders : Map.Map<Common.OrderId, Types.Order>,
) {
  var orderCounter : Nat = 0;

  // ── Public product catalog ──────────────────────────────────────────────

  public query func getProducts() : async [Types.Product] {
    StoreLib.listProducts(products);
  };

  public query func getProductsByCategory(category : Common.Category) : async [Types.Product] {
    StoreLib.getProductsByCategory(products, category);
  };

  public query func getProduct(id : Common.ProductId) : async ?Types.Product {
    StoreLib.getProduct(products, id);
  };

  public query func searchProducts(searchTerm : Text) : async [Types.Product] {
    StoreLib.searchProducts(products, searchTerm);
  };

  // ── Admin product management ────────────────────────────────────────────

  public shared ({ caller }) func adminAddProduct(product : Types.Product) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    StoreLib.addProduct(products, product);
  };

  public shared ({ caller }) func adminUpdateProduct(product : Types.Product) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    StoreLib.updateProduct(products, product);
  };

  public shared ({ caller }) func adminDeleteProduct(id : Common.ProductId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    StoreLib.deleteProduct(products, id);
  };

  // ── Order management ────────────────────────────────────────────────────

  public shared ({ caller }) func createOrder(
    minecraftUsername : Text,
    items : [Types.OrderItem],
    stripeSessionId : Text,
  ) : async Common.OrderId {
    orderCounter += 1;
    let orderId = "order-" # orderCounter.toText() # "-" # Time.now().toText();
    let total = items.foldLeft(0, func(acc : Nat, item : Types.OrderItem) : Nat {
      acc + item.priceInCents * item.quantity
    });
    let order : Types.Order = {
      id = orderId;
      minecraftUsername;
      items;
      totalInCents = total;
      createdAt = Time.now();
      stripeSessionId;
      status = #pending;
    };
    StoreLib.createOrder(orders, order);
    orderId;
  };

  public func confirmOrder(sessionId : Text) : async () {
    // Find the order by stripe session ID and mark completed
    switch (orders.entries().find(func((_, o) : (Common.OrderId, Types.Order)) : Bool {
      o.stripeSessionId == sessionId
    })) {
      case (?(orderId, _)) {
        StoreLib.updateOrderStatus(orders, orderId, #completed);
      };
      case null {};
    };
  };

  public query func getOrder(orderId : Common.OrderId) : async ?Types.Order {
    StoreLib.getOrder(orders, orderId);
  };

  // ── Admin order history ─────────────────────────────────────────────────

  public query ({ caller }) func adminListOrders() : async [Types.Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    StoreLib.listOrders(orders);
  };
};
