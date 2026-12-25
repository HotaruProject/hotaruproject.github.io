async def upgrade(ctx):
    old = ctx.state.get("theme")
    if old is not None and ctx.state.get("notes_theme") is None:
        ctx.state.set("notes_theme", old)
