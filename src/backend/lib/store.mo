import Map "mo:core/Map";
import Text "mo:core/Text";
import Common "../types/common";
import Types "../types/store";

module {
  // ── Product management ──────────────────────────────────────────────────

  public func listProducts(products : Map.Map<Common.ProductId, Types.Product>) : [Types.Product] {
    products.values().filter(func(p) { p.isActive }).toArray();
  };

  public func getProduct(products : Map.Map<Common.ProductId, Types.Product>, id : Common.ProductId) : ?Types.Product {
    products.get(id);
  };

  public func getProductsByCategory(products : Map.Map<Common.ProductId, Types.Product>, category : Common.Category) : [Types.Product] {
    products.values().filter(func(p) { p.isActive and p.category == category }).toArray();
  };

  public func addProduct(products : Map.Map<Common.ProductId, Types.Product>, product : Types.Product) : () {
    products.add(product.id, product);
  };

  public func updateProduct(products : Map.Map<Common.ProductId, Types.Product>, product : Types.Product) : () {
    products.add(product.id, product);
  };

  public func deleteProduct(products : Map.Map<Common.ProductId, Types.Product>, id : Common.ProductId) : () {
    products.remove(id);
  };

  public func searchProducts(products : Map.Map<Common.ProductId, Types.Product>, searchTerm : Text) : [Types.Product] {
    let lower = searchTerm.toLower();
    products.values().filter(func(p) {
      p.isActive and (
        p.name.toLower().contains(#text lower) or
        p.description.toLower().contains(#text lower)
      )
    }).toArray();
  };

  // ── Order management ────────────────────────────────────────────────────

  public func listOrders(orders : Map.Map<Common.OrderId, Types.Order>) : [Types.Order] {
    orders.values().toArray();
  };

  public func getOrder(orders : Map.Map<Common.OrderId, Types.Order>, id : Common.OrderId) : ?Types.Order {
    orders.get(id);
  };

  public func createOrder(orders : Map.Map<Common.OrderId, Types.Order>, order : Types.Order) : () {
    orders.add(order.id, order);
  };

  public func updateOrderStatus(orders : Map.Map<Common.OrderId, Types.Order>, orderId : Common.OrderId, status : Types.OrderStatus) : () {
    switch (orders.get(orderId)) {
      case (?order) {
        orders.add(orderId, { order with status });
      };
      case null {};
    };
  };

  // ── Sample data seeding ─────────────────────────────────────────────────

  public func seedSampleProducts(products : Map.Map<Common.ProductId, Types.Product>) : () {
    let samples : [Types.Product] = [
      // Ranks
      {
        id = "rank-vip";
        name = "VIP Rank";
        description = "Unlock exclusive VIP perks, coloured name tag, and access to VIP-only areas on NEXON SMP.";
        priceInCents = 499;
        category = #ranks;
        imageUrl = "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=400&h=400&fit=crop";
        isActive = true;
      },
      {
        id = "rank-mvp";
        name = "MVP Rank";
        description = "Everything in VIP plus MVP chat prefix, bonus daily rewards, and priority queue access.";
        priceInCents = 999;
        category = #ranks;
        imageUrl = "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=400&fit=crop";
        isActive = true;
      },
      {
        id = "rank-elite";
        name = "Elite Rank";
        description = "The highest rank — Elite prefix, exclusive cosmetics kit, and personal plot in the Elite district.";
        priceInCents = 1999;
        category = #ranks;
        imageUrl = "https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=400&h=400&fit=crop";
        isActive = true;
      },
      // Cosmetics
      {
        id = "cosm-particles";
        name = "Particle Effects Pack";
        description = "Surround your character with stunning particle effects. Choose from fire, ice, lightning and more.";
        priceInCents = 299;
        category = #cosmetics;
        imageUrl = "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=400&fit=crop";
        isActive = true;
      },
      {
        id = "cosm-hats";
        name = "Hats Collection";
        description = "Stand out with a unique hat cosmetic. Includes wizard hat, crown, top hat and seasonal specials.";
        priceInCents = 399;
        category = #cosmetics;
        imageUrl = "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop";
        isActive = true;
      },
      {
        id = "cosm-wings";
        name = "Wings Cosmetic";
        description = "Fly in style with majestic wings cosmetic. Angelic, demon, and dragon variants included.";
        priceInCents = 499;
        category = #cosmetics;
        imageUrl = "https://images.unsplash.com/photo-1601987177651-8edfe6c20009?w=400&h=400&fit=crop";
        isActive = true;
      },
      // Crates
      {
        id = "crate-mystery";
        name = "Mystery Crate";
        description = "A mystery crate containing random in-game items, cosmetics, and bonus rewards. Every open is a surprise!";
        priceInCents = 599;
        category = #crates;
        imageUrl = "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&h=400&fit=crop";
        isActive = true;
      },
      {
        id = "crate-legendary";
        name = "Legendary Crate";
        description = "Guaranteed rare or legendary item drop. Contains exclusive weapons, armour sets, and cosmetics.";
        priceInCents = 1499;
        category = #crates;
        imageUrl = "https://images.unsplash.com/photo-1605979257913-1704eb7b6246?w=400&h=400&fit=crop";
        isActive = true;
      },
      // Coins
      {
        id = "coins-1000";
        name = "1,000 Coins";
        description = "1,000 NEXON coins to spend in the in-game shop on items, boosts, and special perks.";
        priceInCents = 999;
        category = #coins;
        imageUrl = "https://images.unsplash.com/photo-1621155346337-1d19476ba7d6?w=400&h=400&fit=crop";
        isActive = true;
      },
      {
        id = "coins-5000";
        name = "5,000 Coins";
        description = "5,000 NEXON coins — best value pack. Save 20% compared to buying smaller coin bundles.";
        priceInCents = 3999;
        category = #coins;
        imageUrl = "https://images.unsplash.com/photo-1628251721369-9bab0845261e?w=400&h=400&fit=crop";
        isActive = true;
      },
    ];

    for (product in samples.values()) {
      products.add(product.id, product);
    };
  };
};
