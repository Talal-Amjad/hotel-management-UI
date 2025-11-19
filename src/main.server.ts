import { platformServer } from '@angular/platform-server';
import { ApplicationRef, NgModuleRef } from '@angular/core';
import { BootstrapContext } from '@angular/platform-browser';
import { AppModule } from './app/app.module';

const bootstrap = (context: BootstrapContext) =>
	platformServer()
		.bootstrapModule(AppModule)
		.then((mod: NgModuleRef<AppModule>) => mod.injector.get(ApplicationRef));

export default bootstrap;
