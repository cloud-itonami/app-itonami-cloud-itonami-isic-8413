import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakePermitApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationType: {
      displayName: 'ApplicationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentCount: {
      displayName: 'DocumentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    processingStage: {
      displayName: 'ProcessingStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedDate: {
      displayName: 'SubmittedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Accepts a new permit application into the processing queue and logs the intake event.
   */
  export interface Params {
    readonly applicationType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly processingStage: ActionParam.PrimitiveType<'string'>;

    readonly submittedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Accepts a new permit application into the processing queue and logs the intake event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakePermitApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakePermitApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Accepts a new permit application into the processing queue and logs the intake event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicationType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [documentCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"string">} processingStage
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakePermitApplication extends ActionDefinition<intakePermitApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakePermitApplication';
    description: 'Accepts a new permit application into the processing queue and logs the intake event.';
    displayName: 'Intake Permit Application';
    modifiedEntities: {
      PermitApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: intakePermitApplication.ParamsDefinition;
    rid: 'ri.action.intake-permit-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-permit-application';

    signatures: intakePermitApplication.Signatures;
  };
  apiName: 'intakePermitApplication';
  type: 'action';
  unsanitizedApiName: 'intake-permit-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakePermitApplication: intakePermitApplication = {
  apiName: 'intakePermitApplication',
  type: 'action',
  unsanitizedApiName: 'intake-permit-application',
  osdkMetadata: $osdkMetadata,
};
