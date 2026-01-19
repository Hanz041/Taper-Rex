import { Module } from '@nestjs/common';
import { TeamsModule } from './teams/teams.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [TeamsModule, AuthModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
