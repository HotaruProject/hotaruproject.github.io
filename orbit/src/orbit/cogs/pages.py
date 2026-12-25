from hotaru_sdk import Cog, Config, Context, command, field, ui


class Settings(Config):
    volume: int = field(default=50, min=0, max=100)


class Pages(Cog):
    @command()
    async def book(self, ctx: Context):
        settings = Settings(ctx)
        pages = [str(settings.volume), ctx.t("greeting", name="Sam")]
        await ctx.respond(pages[0], view=ui.Pagination(pages))
