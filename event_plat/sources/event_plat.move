module event_plat::reputation_registry {
    use sui::tx_context::sender;
    use sui::transfer;
    use sui::table;
    use sui::object;
    use std::vector;

    // Errors
    const E_ALREADY_REGISTERED: u64 = 1;
    const E_NOT_REGISTERED: u64 = 2;

    /// Admin capability (one per deployer)
    public struct AdminCap has key { id: UID }

    /// Reputation record stored in table (must be 'store' to be a table value)
    public struct Reputation has store {
        level: u64,
        points: u64,
    }

    /// Registry object holds reputations & allowances
    public struct Registry has key {
        id: UID,
        reputations: table::Table<address, Reputation>,
        allowances: table::Table<address, u64>,
    }

    // init must be internal (not public)
    fun init(ctx: &mut TxContext) {
        // create an admin capability in the deployer's account
        transfer::transfer(AdminCap { id: object::new(ctx) }, sender(ctx));

        // create and share registry
        let reg = Registry {
            id: object::new(ctx),
            reputations: table::new<address, Reputation>(ctx),
            allowances: table::new<address, u64>(ctx),
        };
        transfer::share_object(reg);
    }

    /// Register the caller's address in the reputation table (entry function)
    public entry fun register_user(reg: &mut Registry, ctx: &mut TxContext) {
        let user = sender(ctx);
        if (table::contains(&reg.reputations, user)) {
            abort E_ALREADY_REGISTERED
        };
        let rep = Reputation { level: 1, points: 0 };
        table::add(&mut reg.reputations, user, rep);
    }

    /// Admin helper: initialize reputation for arbitrary address
    public fun admin_register(admin: &AdminCap, reg: &mut Registry, addr: address) {
        let _ = admin;
        if (!table::contains(&reg.reputations, addr)) {
            table::add(&mut reg.reputations, addr, Reputation { level: 1, points: 0 });
        }
    }

    /// Read-only helper; returns 0 if not registered
    public fun get_points(reg: &Registry, addr: address): u64 {
        if (!table::contains(&reg.reputations, addr)) {
            0
        } else {
            let rep_ref = table::borrow(&reg.reputations, addr);
            rep_ref.points
        }
    }

    /// Admin/updater: add points (no entry - callable by other modules)
    public fun add_points(reg: &mut Registry, addr: address, amount: u64) {
        assert!(table::contains(&reg.reputations, addr), E_NOT_REGISTERED);
        let rep_ref = table::borrow_mut(&mut reg.reputations, addr);
        rep_ref.points = rep_ref.points + amount;
    }

    /// Admin/updater: subtract points, clamped to zero
    public fun sub_points_clamped(reg: &mut Registry, addr: address, amount: u64) {
        assert!(table::contains(&reg.reputations, addr), E_NOT_REGISTERED);
        let rep_ref = table::borrow_mut(&mut reg.reputations, addr);
        if (rep_ref.points > amount) {
            rep_ref.points = rep_ref.points - amount;
        } else {
            rep_ref.points = 0;
        }
    }

    /// Example privilege action: bump level
    public fun admin_bump_level(admin: &AdminCap, reg: &mut Registry, addr: address) {
        let _ = admin;
        assert!(table::contains(&reg.reputations, addr), E_NOT_REGISTERED);
        let rep_ref = table::borrow_mut(&mut reg.reputations, addr);
        rep_ref.level = rep_ref.level + 1;
    }
}
