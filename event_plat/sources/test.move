module event_plat::event_attendance {
    use sui::tx_context::sender;
    use sui::transfer;
    use sui::table;
    use sui::object;
    use std::vector;

    use event_plat::reputation_registry::{AdminCap, Registry, add_points, sub_points_clamped};

    // Errors
    const E_NOT_RSVPed: u64 = 101;
    const E_ALREADY_RSVP: u64 = 102;

    /// EventRegistry: per-event RSVP/attendance lists (shared object)
    public struct EventRegistry has key {
        id: UID,
        rsvp_table: table::Table<u64, vector<address>>,
        attended_table: table::Table<u64, vector<address>>,
    }

    // init must be internal
    fun init(ctx: &mut TxContext) {
        let er = EventRegistry {
            id: object::new(ctx),
            rsvp_table: table::new<u64, vector<address>>(ctx),
            attended_table: table::new<u64, vector<address>>(ctx),
        };
        transfer::share_object(er);
    }

    /// User RSVPs to `event_id`
    public entry fun rsvp(event_reg: &mut EventRegistry, event_id: u64, ctx: &mut TxContext) {
        let user = sender(ctx);

        if (!table::contains(&event_reg.rsvp_table, event_id)) {
            table::add(&mut event_reg.rsvp_table, event_id, vector::empty<address>());
        };

        let rsvps_ref = table::borrow_mut(&mut event_reg.rsvp_table, event_id);
        let mut i = 0;
        while (i < vector::length(rsvps_ref)) {
            if (*vector::borrow(rsvps_ref, i) == user) {
                abort E_ALREADY_RSVP
            };
            i = i + 1;
        };
        vector::push_back(rsvps_ref, user);
    }

    /// Admin marks `user` as present; gives +10 points immediately
    public entry fun mark_attendance(
        admin: &AdminCap,
        event_reg: &mut EventRegistry,
        registry: &mut Registry,
        event_id: u64,
        user: address
    ) {
        let _ = admin;

        // ensure RSVP list exists and contains user
        assert!(table::contains(&event_reg.rsvp_table, event_id), E_NOT_RSVPed);
        let rsvps_ref = table::borrow(&event_reg.rsvp_table, event_id);
        let mut found = false;
        let mut i = 0;
        while (i < vector::length(rsvps_ref)) {
            if (*vector::borrow(rsvps_ref, i) == user) { found = true; break; };
            i = i + 1;
        };
        assert!(found, E_NOT_RSVPed);

        // ensure attended vector exists
        if (!table::contains(&event_reg.attended_table, event_id)) {
            table::add(&mut event_reg.attended_table, event_id, vector::empty<address>());
        };
        let attended_ref = table::borrow_mut(&mut event_reg.attended_table, event_id);

        // avoid double-marking
        let mut j = 0;
        while (j < vector::length(attended_ref)) {
            if (*vector::borrow(attended_ref, j) == user) { return; };
            j = j + 1;
        };
        vector::push_back(attended_ref, user);

        // update reputation: +10
        add_points(registry, user, 10);
    }

    /// Finalize event: penalize RSVPed-but-not-attended users with -5 (clamped)
    public entry fun finalize_event(
        admin: &AdminCap,
        event_reg: &mut EventRegistry,
        registry: &mut Registry,
        event_id: u64
    ) {
        let _ = admin;
        if (!table::contains(&event_reg.rsvp_table, event_id)) { return; };

        let rsvps_ref = table::borrow(&event_reg.rsvp_table, event_id);
        let attended_exists = table::contains(&event_reg.attended_table, event_id);

        let mut i = 0;
        while (i < vector::length(rsvps_ref)) {
            let user = *vector::borrow(rsvps_ref, i);

            let mut present = false;
            if (attended_exists) {
                let attended_ref = table::borrow(&event_reg.attended_table, event_id);
                let mut j = 0;
                while (j < vector::length(attended_ref)) {
                    if (*vector::borrow(attended_ref, j) == user) { present = true; break; };
                    j = j + 1;
                };
            };

            if (!present) {
                sub_points_clamped(registry, user, 5);
            };

            i = i + 1;
        };
    }
}
